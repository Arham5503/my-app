import user from "../../../models/users.model";
import bcrypt from "bcrypt";
import dbConnect from "../../../lib/dbConnect";
import { NextResponse } from "next/server";

// Everytime need db connection
await dbConnect();

// Post request
export async function POST(request) {
  const { username, email, password } = await request.json();
  if (!username || !email || !password) {
    return NextResponse.json(
      { message: "All fields are required" },
      { status: 400 },
      { username, email, password }
    );
  }
  try {
    const exist = await user.findOne({ email });
    if (exist) {
      return NextResponse.json(
        { message: "Email already Exist" },
        { status: 400 }
      );
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const insert = new user({ username, email, password: hashedPassword });
    await insert.save();
    return NextResponse.json(
      {
        message: "Signed Up Successfully!!",
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error("Signup Error:", error);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
