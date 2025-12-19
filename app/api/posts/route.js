import post from "../../../models/posts.model";
import dbConnect from "../../../lib/dbConnect";
import cloudinary from "../../../lib/cloudinary"
import { NextResponse } from "next/server";

export async function POST(request) {
    await dbConnect()
    const formData= await request.formData()
     const title = formData.get("title");
    const content = formData.get("content");
    const image = formData.get("image");
    if(!title || !content){
        return NextResponse.json({
            message:"Title and Content are required",
            status:400
        })
    }
    try {

         // Convert file to buffer for Cloudinary
    const buffer = Buffer.from(await image.arrayBuffer());

    // Upload to Cloudinary
    const upload = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: "posts" }, (err, result) => {
          if (err) reject(err);
          resolve(result);
        })
        .end(buffer);
    });

    // Create new post
    const newPost = new post({
      title,
      content,
      image: upload.public_id, // store Cloudinary public_id
    });
    
        await newPost.save()
        return NextResponse.json({
            message:"Post Created Successfully",
            status:200,
        })
    } catch (error) {
        console.log("Failed To create new post", error)
return
    }
}