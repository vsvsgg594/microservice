import {Request,Response,NextFunction} from "express";
import {validateToken} from "../utils/user-service";

export const authMiddleware=async(
    req:Request,
    res:Response,
    next:NextFunction
)=>{
    try{
        const token = req.headers.authorization;
        if(!token){
            return res.status(401).json({message:"token is missing"});
        }
        const decoded=validateToken(token);
        if(!decoded){
            return res.status(402).json({message:"Invalid token"});
        }
        req.user=decoded;
        next();

    }catch(error:any){

    }
}