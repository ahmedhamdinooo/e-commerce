import env from "../../config/config.js";
export const globalError=(err,req,res,next)=>{
err.statusCode=err.statusCode || 500;
if(err.message==="Unexpected field"){
    err.message = "error maxCount 3"
}
if(process.env.NODE_ENV==='development'){
devMode(err,res)
}else{
prodMode(err,res)
}
}

let devMode=(err,res)=>{
res
.status(err.statusCode)
.json({status:err.statusCode,msg:err.message,err,stack:err.stack});

}


let prodMode=(err,res)=>{
    res
    .status(err.statusCode)
    .json({status:err.statusCode,msg:err.message});

}