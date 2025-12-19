import mongoose from "mongoose";


const postSchema= mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    },
    image:{
        type:String,
    }
})


const post= mongoose.models.posts || mongoose.model("posts",postSchema)
export default post