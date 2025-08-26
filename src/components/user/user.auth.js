import { AppError } from '../../utils/AppError.js'
import { catchAsyncError } from '../../utils/catchAsync.js'
import userModel from './user.model.js'
import bcrypt from "bcrypt"
import JWT from "jsonwebtoken"
import crypto from "crypto";
import sendEmail from "../../utils/sendemail.js";


//to signout
export const signup = catchAsyncError(async (req, res,next) => {
    let isuser = await userModel.findOne({ email: req.body.email });
    if (isuser) return next(new AppError("user already exists", 401));
    const user = new userModel(req.body);
    await user.save();
    res.status(200).json({ status: "success", data: user  });
});


//to signin
export const signin = catchAsyncError(async (req, res,next) => {
    let user = await userModel.findOne({ email: req.body.email });
    if (!user || !(await bcrypt.compare(req.body.password,user.password)) ) 
        return next(new AppError("incorrect email or password", 401));
    let token = JWT.sign(
        {name:user.name,userId:user._id},
        process.env.JWT_KEY)
    res.status(200).json({ status: "login success", token  });

});



export const ProtectedRoutes = catchAsyncError(async (req, res,next) => {
    let token = req.headers.token;
    if(!token) return next(new AppError("token not provided", 401));
    let decoded = await JWT.verify(
        token,
        process.env.JWT_KEY);
    let user= await userModel.findById(decoded.userId);
    if(!user) return next(new AppError("user not found", 401));
    if (user.passwordChangedAt) {
    let changePassword = parseInt(user.passwordChangedAt.getTime() / 1000);
    if (changePassword > decoded.iat) {
    return next(new AppError("password changed", 401));
    }
}
    req.user=user
    next()

});


export const allowedTo=(...roles)=>{
    return catchAsyncError(async (req, res,next) => {
    if(!roles.includes(req.user.role))
    return next(
    new AppError("You are not authorized to acces this route", 401));
    next()

})} 

// forgot password
export const forgotPassword = catchAsyncError(async (req, res, next) => {
    const user = await userModel.findOne({ email: req.body.email });
    if (!user) return next(new AppError("No user with this email", 404));

  // generate reset token
    const resetToken = user.createPasswordResetToken();
    await user.save({ validateBeforeSave: false });

    const resetURL = `${req.protocol}://${req.get(
    "host"
    )}/users/resetPassword/${resetToken}`;

    const message = `Forgot your password? Reset it here: ${resetURL}`;

    try {
    await sendEmail({
        email: user.email,
        subject: "Your password reset token (valid for 10 min)",
        message,
    });

    res.status(200).json({
        status: "success",
        message: "Token sent to email!",
    });
    } catch (err) {
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save({ validateBeforeSave: false });

    return next(new AppError("There was an error sending the email", 500));
    }
});

// reset password
export const resetPassword = catchAsyncError(async (req, res, next) => {
    const hashedToken = crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex");

    const user = await userModel.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
    });

    if (!user) return next(new AppError("Token is invalid or expired", 400));

    user.password = req.body.password;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();

    res.status(200).json({ status: "success", message: "Password reset done" });
});