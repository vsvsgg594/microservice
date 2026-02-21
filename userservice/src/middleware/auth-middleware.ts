import {Request ,Response,NextFunction} from "express";
import { jwtUserPaylaod } from "../utils/types/user-interface";
import { verifyToken } from "../utils/fn/jwt-confige";


export const authMiddleware=(req:Request &{user?:jwtUserPaylaod},
    res:Response,
    next:NextFunction,
)=>{
    try{
        const token= req.headers.authorization;
        if(!token){
            return res.status(401).json({message:"Token is missing"});
        }
        const decoded=verifyToken(token);
        if(!decoded){
            return res.status(401).json({message:"token is wrong or invalid"});
        }
        req.user=decoded;
        next();

    }catch(error:any){
      return res.status(500).json({
      message: "Authorization failed",
      error,
    });

    }
}