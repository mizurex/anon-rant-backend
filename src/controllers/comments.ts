import { Request, Response } from "express";
import { PostModel } from "../models/post";
import { getFormattedDateTime } from "../utils/date-time";

export const createPost = async (req: Request, res: Response) => {
    try {
        const { text } = req.body;
        if( !text) return res.status(400).json({message:' text are required'});
        const textId = crypto.randomUUID();
        const createdAt = getFormattedDateTime();
        const postExists = await PostModel.findOne({postId:3});
        if(!postExists ){
        const post = await PostModel.create({postId:3,text:{text:text,votes:0,textId:textId,createdAt:createdAt}});
       return res.status(201).json({message:'Post created successfully',post});
        }
        const updatePost = await PostModel.updateMany({postId:3},{$push:{text:{text:text,votes:0,textId:textId,createdAt:createdAt}}});   
        return res.status(200).json({message:'Post updated successfully',updatePost});
    } catch (error) {
        console.error("Error creating post", error);
        return res.status(500).json({ message: "Internal server error " });
    }
};

export const getPosts = async (req:Request,res: Response)=>{
    try{
        const posts = await PostModel.find();
        return res.status(200).json({message:'Posts fetched successfully',posts});
    }catch(error){
        console.error("Error fetching posts", error);
        return res.status(500).json({ message: "Internal server error " });
    }
}

export const postVote = async (req: Request, res: Response) => {
    try {
      const { textId, vote } = req.body;
      if (textId === undefined || vote === undefined)
        return res.status(400).json({ message: "textId and vote are required" });
  
      const post = await PostModel.findOne({ postId: 3 });
      if (!post) return res.status(404).json({ message: "Post not found" });

      const textArray = Array.isArray(post.text) ? post.text : [];

      const textItem = textArray.find((t: any) => t.textId === textId);
      if (!textItem)
        return res.status(404).json({ message: "Text not found" });
  
      textItem.votes += vote;
      post.markModified("text");
      await post.save();
  
      return res
        .status(200)
        .json({ message: "Vote updated successfully", updatedText: textItem });
    } catch (error) {
      console.error("Error updating vote", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  };
  