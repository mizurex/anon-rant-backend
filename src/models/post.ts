import mongoose, { Schema, Document } from "mongoose";


interface TextInterface{
  textId:number;
  text:string;
  votes:number;
  createdAt:Date;
}


const postSchema = new Schema({
  postId: { type: Number, required: true, unique: true, index: true },
  text: { type: Array<TextInterface>, required: true },
});

export const PostModel = mongoose.model("Post", postSchema);
