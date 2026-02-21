import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const ACCESS_TOKEN=process.env.ACCESS_TOKEN_SECRET;
const REFRESH_TOEKN=process.env.REFRESH_TOKEN_SECRE;

export const generateAccessToken=(paylaod:object)=>{
    return jwt.sign(paylaod,ACCESS_TOKEN,{expiresIn:"24h"})
}

export const generateRefreshToken=(paylaod:object)=>{
    return jwt.sign(paylaod,REFRESH_TOEKN,{expiresIn:"5d"});
}

export const verifyToken=(token:string)=>{
    return jwt.verify(token,ACCESS_TOKEN)

}