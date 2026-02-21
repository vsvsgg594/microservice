import {JwtPayload} from "jsonwebtoken";
export interface LoginPayload{
    email:string;
    password:string;
}

export interface RegisterPaylaod{
    userId:string;
    name:string;
    email:string;
    password:string;
    role:string;
}

export interface jwtUserPaylaod extends JwtPayload{
    userId:string;
    email:string;
    role:string;
}