import User from "../models/user-model";
import {LoginPayload, RegisterPaylaod} from "../utils/types/user-interface";
import bcrypt from "bcrypt";
import {generateuuId} from "../utils/fn/generate-uuid";
import { generateAccessToken } from "../utils/fn/jwt-confige";
class UserService{
    static async registerUser(paylaod:RegisterPaylaod){
        try{
            if(!paylaod){
                console.log("empty payload")
            }
            const{name,email,password,role}=paylaod;
            if(!name||!email||!password){
                throw new Error("All fields are required");
            }
            const existUser= await User.findOne({where:{email:email}});
            if(existUser){
                throw new Error("User exists");
            }
            const hashPassword=await bcrypt.hash(password,12);
            const user=await User.create({
                userId:generateuuId(),
                name,
                email,
                password:hashPassword,
                role:role||"user"

            })
            return user;
        }catch(error:any){
            console.log("failed to register", error);
            throw new Error("failed to register user");

        }

    }

    static async loginUser(paylaod:LoginPayload){
        try{
            const{email,password}=paylaod;
            if(!email||!password){
                throw new Error("email or password are requried");
            }
            const exitsUser=await User.findOne({where:{email:email}});
            console.log("user",exitsUser);
            if(!exitsUser){
                throw new Error("User not exist");
            }
            const validate_password=await exitsUser.validatePassword(password);
            if(!validate_password){
                throw new Error("password is invalid");
            }
            const accessToken=generateAccessToken(
                {
                    userId:exitsUser.userId,
                    email:exitsUser.email,
                    role:exitsUser.role

                }
            )
            console.log("usse",accessToken);
            return {
                message:"User login successfully",
                user:exitsUser,
                accessToken
            }

        }catch(error:any){
            console.log("error", error);
            throw error;

        }
    }
}

export default UserService;