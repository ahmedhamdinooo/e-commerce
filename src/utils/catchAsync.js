export const catchAsyncError=(handle)=>{
    return (req,res,next)=>{
    handle(req,res,next).catch((err)=>{
        next(err);
    })
    }
}