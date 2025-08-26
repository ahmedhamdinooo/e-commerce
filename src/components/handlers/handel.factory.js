import slugify from 'slugify'
import { AppError } from '../../utils/AppError.js'
import { catchAsyncError } from '../../utils/catchAsync.js'
import Apifeature from '../../utils/ApiFeatures.js';
import cloudinary from "../../utils/cloudinary.js";




//to add new document
export const createOne = (Model) => {
return catchAsyncError(async (req, res,next) => {
    let imgs = [];

    if (req.body.name) {
    req.body.slug = slugify(req.body.name);
    }

    if (req.file) {
    const result = await cloudinary.uploader.upload(req.file.path);
    req.body.image = result.secure_url;
    }

    if (req.files?.imageCover && req.files.imageCover[0]) {
    const cover = await cloudinary.uploader.upload(req.files.imageCover[0].path);
    req.body.imageCover = cover.secure_url;
    }

    if (req.files?.images && req.files.images.length > 0) {
    for (let img of req.files.images) {
        const uploaded = await cloudinary.uploader.upload(img.path);
        imgs.push(uploaded.secure_url);
    }
    req.body.images = imgs;
    }
    // Email check only if Model is document
    if (req.body.email && Model.schema.paths.email) {
    const isUser = await Model.findOne({ email: req.body.email });
    if (isUser) return next(new AppError("Document already exists", 409));
}
// ✅ Reviews check: one user can make only one review per product
    if (Model.modelName === "review") {
        const isReview = await Model.findOne({ 
        user: req.user._id, 
        product: req.body.product 
        });
        if (isReview) {
        return next(new AppError("You already created a review for this product", 400));
        }
    }
    const document = await Model.create(req.body);

    res.status(201).json({ status: "success", data: document });
});
};



// to get specific documents
export const getbyid =(Model)=>{
    return catchAsyncError(async(req,res,next)=>{
        const {id}=req.params
        let document = await Model.findById(id)
        if(!document){
    next(new AppError("document not found",400))    }else{
        res.status(200).json({result:document});
        }
    })
}


// to get all documents
export const getall =(Model)=>{
    return catchAsyncError(async(req,res)=>{    
    let apifeature =new Apifeature(Model.find(),req.query, req.params)
    .pagnition()
    .filter()
    .search()
    .sort()
    .fields()
    let document = await apifeature.mongooseQuery
    res.status(200).json({page:apifeature.page,data:document});
}
)
}


// to update specific documents
export const Updateone = (Model) => {
return catchAsyncError(async (req, res, next) => {
    const { id } = req.params;

    if (req.body.name) {
    req.body.slug = slugify(req.body.name);
    }

    if (req.file) {
    const result = await cloudinary.uploader.upload(req.file.path, { folder: "uploads" });
    req.body.image = result.secure_url;
    }

    if (req.files?.imageCover && req.files.imageCover[0]) {
    const cover = await cloudinary.uploader.upload(req.files.imageCover[0].path, { folder: "products" });
    req.body.imageCover = cover.secure_url;
    }

    if (req.files?.images && req.files.images.length > 0) {
    let imgs = [];
    for (let img of req.files.images) {
        const uploaded = await cloudinary.uploader.upload(img.path, { folder: "products" });
        imgs.push(uploaded.secure_url);
    }
    req.body.images = imgs;
    }
// ✅ Review check: مينفعش يوزر يعدل ريفيو مش بتاعه
    if (Model.modelName === "review") {
    const isReview = await Model.findById(id);
    if (!isReview) {
        return next(new AppError("Review not found", 404));
    }

      // نتأكد إن اليوزر اللي عامل login هو صاحب الريفيو
    if (isReview.user._id.toString() !== req.user._id.toString()) {
        return next(new AppError("You are not allowed to edit this review", 403));
    }
    }
    const document = await Model.findByIdAndUpdate(id, req.body, { new: true });

    if (!document) return next(new AppError("Document not found", 404));

    res.status(200).json({ status: "success", data: document });
});
};


// to change password
export const Changepassword = (Model) => {
return catchAsyncError(async (req, res, next) => {
    const { id } = req.params;
    req.body.passwordChangedAt=Date.now();
    const document = await Model.findByIdAndUpdate(id, req.body, { new: true });
    !document &&  next(new AppError("document not found", 404));
    document && res.status(200).json({ status: "success", data: document });
});
};

// to delete specific documents
export const deleteone=(Model)=>{
return catchAsyncError(async(req,res,next)=>{
    const {id}=req.params;
// ✅ لو الموديل review نتحقق
    if (Model.modelName === "review") {
    const isReview = await Model.findById(id);
    if (!isReview) {
        return next(new AppError("Review not found", 404));
    }

      // لو اليوزر مش admin ولا صاحب الريفيو → مش مسموح
    if (req.user.role !== "admin" && isReview.user.toString() !== req.user._id.toString()) {
        return next(new AppError("You are not allowed to delete this review", 403));
    }
    }
    let document = await Model.findByIdAndDelete(id)
    if(!document){
next(new AppError("document not found",400)) 
}else{
    res.status(200).json({result:document});
    }
})
}