import user from "../../../models/users.model";
import bcrypt from "bcrypt";
import dbConnect from "../../../lib/dbConnect";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const createAccessToken=(user)=>{
  return jwt.sign({email:user.email},process.env.JWT_ACCESS_SECRET,{expiresIn:process.env.ACCESS_TOKEN_EXP})
}
const createRefreshToken=(user)=>{
  return jwt.sign({email:user.email},process.env.JWT_REFRESH_SECRET,{expiresIn:process.env.REFRESH_TOKEN_EXP})
}



export async function POST(request) {
    await dbConnect();

  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const userRecord = await user.findOne({ email });
    if (!userRecord) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const isMatch = await bcrypt.compare(password, userRecord.password);
    if (!isMatch) {
      return NextResponse.json({ message: "Invalid password" }, { status: 401 });
    }
const accessToken = createAccessToken(userRecord);
const refreshToken = createRefreshToken(userRecord);

   const response = NextResponse.json({
  message: "Login successful",
  success: true,
  accessToken,
});

response.cookies.set("refreshToken", refreshToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "none",
  maxAge: 7 * 24 * 60 * 60,
});

return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
