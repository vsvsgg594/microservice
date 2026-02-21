import express, { urlencoded } from "express";
import { createServer } from "http";
import connectDB from "./database/connect-db";
import dotenv from "dotenv";
import router from "./routes/index";

dotenv.config();


const app =express();

const server= createServer(app);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(router);


async function initialize(){
    try{
        connectDB();
        server.listen(process.env.PORT,()=>{
            console.log(`server is listen at ${process.env.PORT}`)
        })


    }catch(error:any){
        console.log("error", error);

    }
}
initialize()