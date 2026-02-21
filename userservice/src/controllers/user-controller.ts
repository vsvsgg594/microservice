import UserService from "../services/user-service";
import {Request,Response} from "express";


export class UserController{
    static async registerUser(req:Request , res:Response){
        try{
            const response= await UserService.registerUser(req.body);
            return res.status(201).json({message:"user create successfully",response});

        }catch(error){
            return res.status(401).json({message:"failed to create user"})

        }
    }
    static async loginUser(req:Request, res:Response){
        try{
            const data=await UserService.loginUser(req.body);
            console.log("data", data);
            return res.status(200).json({message:"User login successfully",data});

        }catch(error:any){
            return res.status(501).json({message:"failed to login user"})

        }

    }
}