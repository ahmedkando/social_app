import mongoose from "mongoose";
import { DB_URL } from "../config";

export function connectToDB(){
    mongoose.connect(DB_URL)
    .then(()=> console.log("connected to DB"))
    .catch((err)=> console.log("failed to connect to DB", err.message)) 
}