import mongoose from "mongoose";
import { config } from "./config.js";

mongoose.connect(config.db.uri);
 
const connection = mongoose.connection;

connection.once("open", () =>{
    console.log("DB IS CONNECTED");

    connection.on("disconnected", () => {
        console.log("DB IS DISCONNECTD");
    })

    connection.on("error", (error) =>{
        console.log("ERROR FOUND" + error);
    })
});