import mongoose from "mongoose";
import env from "../../config/config.js";

export const dbConnection=()=>{
    mongoose.connect(process.env.CONNECTION_STRING).then(()=>{
        console.log("db connection established");
    })
    .catch((err)=>{
        console.log(err);
        
    })
}
