import { AppError } from '../../utils/AppError.js'
import { catchAsyncError } from '../../utils/catchAsync.js'
import userModel from '../user/user.model.js'




//to add wishlist
export const addtowishlist =catchAsyncError(async (req, res,next) => {
    let wishlist =await userModel.findByIdAndUpdate(req.user._id,{
        $addToSet:{wishlist:req.body.product}
    },{new:true})
    !wishlist && next(new AppError("wishlist not found",400));
    wishlist && res.status(200).json(wishlist);
});




// to remove wishlist
export const removeFromwishlist =catchAsyncError(async (req, res,next) => {
    let wishlist =await userModel.findByIdAndUpdate(req.user._id,{
        $pull:{wishlist:req.body.product}
    },{new:true})
    !wishlist && next(new AppError("wishlist not found",400));
    wishlist && res.status(200).json(wishlist);
});


// to get all wishlist
export const getUserwishlist =catchAsyncError(async (req, res,next) => {
    let wishlist =await userModel.findById(req.user._id)
    !wishlist && next(new AppError("wishlist not found",400));
    wishlist && res.status(200).json(wishlist);
});