import dbConnect from "@/lib/dbConnect";
import Post from "@/models/posts.model";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    await dbConnect();

    const posts = await Post.find().sort({ createdAt: -1 });

    return NextResponse.json(posts, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
};
