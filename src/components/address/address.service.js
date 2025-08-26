    import { AppError } from '../../utils/AppError.js'
    import { catchAsyncError } from '../../utils/catchAsync.js'
    import userModel from '../user/user.model.js'




    //to add Address
    export const addtoAddress =catchAsyncError(async (req, res,next) => {
        let {addresses} =await userModel.findByIdAndUpdate(req.user._id,{
            $addToSet:{addresses:req.body}
        },{new:true})
        !addresses && next(new AppError("Address not found",400));
        addresses && res.status(200).json(addresses);
    });




// // to remove Address
export const removeFromAddress =catchAsyncError(async (req, res,next) => {
    let {addresses} =await userModel.findByIdAndUpdate(req.user._id,{
        $pull:{addresses:{_id:req.body.address}}
    },{new:true})
    !addresses && next(new AppError("Address not found",400));
    addresses && res.status(200).json(addresses);
});


// // to get all Address
export const getUserAddress =catchAsyncError(async (req, res,next) => {
    let {addresses} =await userModel.findById(req.user._id)
    !addresses && next(new AppError("Address not found",400));
    addresses && res.status(200).json(addresses);
});