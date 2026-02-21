import express from "express";
import {createServer} from "http";
import dotenv from "dotenv";
import connectDB from "./database/connectionDb";
import router from "./routes/index";
dotenv.config();
const app=express();
const server = createServer(app);

app.use(express.json());

app.use(router);

async function initialize(){
    try{
        connectDB();
        const PORT=process.env.PORT;
        server.listen(PORT,()=>{console.log(`server is running at ${PORT}`)})

    }catch(error){
        console.log("failed to create server", error);

    }
}
initialize();

