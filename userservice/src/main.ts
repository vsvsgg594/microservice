import express from "express";
import { createServer } from "http";
import dotenv from "dotenv";
import sequelize from "./database/sequialize";
import router from "./routes";
dotenv.config();

const app =express();



const server=createServer(app);
app.use(express.json());
app.use(router);

async function initialize(){
    try{
        const connection = await sequelize.sync({alter:true});
        if(connection){
            console.log("database connected succesfully");
        }else{
            console.log("failed to connect database");
        }
        server.listen(process.env.PORT,()=>{
            console.log(`server run at ${process.env.PORT}`)
        })

    }catch(error){
        console.log("failed to run server", server)

    }
}

initialize()