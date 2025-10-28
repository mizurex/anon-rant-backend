import { Request, Response } from "express";
import { UserModel } from "../models/user";

export const createUser = async (req: Request, res: Response) => {
    try{
        const {username} = req.body;
        const existingUser = await UserModel.findOne({username});
        if(existingUser){
            return res.status(400).json({message:"User already exists, pick a different username"});
        }
        const user = await UserModel.create({username});
        return res.status(201).json({message:"User created successfully",user});
    }catch(error){
        console.error("Error creating user", error);
        return res.status(500).json({ message: "Internal server error " });
    }
}