import { AppError } from '../../utils/AppError.js'
import { catchAsyncError } from '../../utils/catchAsync.js'
import cartModel from './cart.model.js'
import productModel from '../product/product.model.js'
import copounModel from '../coupon/coupon.model.js'
function calTotalCartPrice(cart) {
let totalPrice = 0;
cart.cartItems.forEach((elm) => {
    totalPrice += elm.price * elm.quantity;
});
cart.totalPrice = totalPrice;

if (cart.discount && cart.discount > 0) {
    cart.totalPriceAfterDiscount = (
      cart.totalPrice - (cart.totalPrice * cart.discount) / 100
    ).toFixed(2);
} else {
    cart.totalPriceAfterDiscount = undefined; // أو 0 لو عايز
}
}

//to add cart
export const addproductToCart =catchAsyncError(async (req, res,next) => {
    let {price} = await productModel.findById(req.body.product).select('price')
    req.body.price=price
    let cart =await cartModel.findOne({user:req.user._id})
    if(!cart){
        let newCart = new cartModel({
            cartItems:[req.body],
            user:req.user._id
        })
        calTotalCartPrice(newCart)
        await newCart.save()
        res.status(200).json(newCart);
    }else {
            let findproduct =cart.cartItems.find((elm)=>elm.product==req.body.product) 
            if(findproduct){
                findproduct.quantity +=1
            }else{
                cart.cartItems.push(req.body)
            }
            calTotalCartPrice(cart)
            await cart.save()
            res.status(200).json(cart);
    }
    
});


export const removeProductFromCart =catchAsyncError(async (req, res,next) => {
const { itemId } = req.body;
    if (!itemId) return next(new AppError('Please provide an itemId', 400));

  // 1️⃣ هات الكارت
    const cart = await cartModel.findOne({ user: req.user._id });
    if (!cart) return next(new AppError('Cart not found', 404));

  // 2️⃣ شيل الـ item manually
    cart.cartItems = cart.cartItems.filter((elm) => !elm._id.equals(itemId));

  // 3️⃣ احسب التوتال الجديد
    calTotalCartPrice(cart);

    await cart.save();

    res.status(200).json({
    status: 'success',
    results: cart.cartItems.length,
    data: {
        cartItems: cart.cartItems,
        totalPrice: cart.totalPrice,
        totalPriceAfterDiscount: cart.totalPriceAfterDiscount,
    },
    });
});    



export const UpdateQuantity =catchAsyncError(async (req, res,next) => {
    let cart =await cartModel.findOne({user:req.user._id})
            let findproduct =cart.cartItems.find((elm)=>elm.product==req.body.product) 
            if(!findproduct) return next(new AppError('product not found',404))
            if(findproduct){
                findproduct.quantity =req.body.quantity
            }
            calTotalCartPrice(cart)
            
            await cart.save()
            res.status(200).json(cart);
});

export const Applycopoun =catchAsyncError(async (req, res,next) => {
    let coupon = await copounModel.findOne({code:req.body.code,expires:{$gt:Date.now()}})
    if(!coupon) return next(new AppError('coupon not found or expired'))
    let cart =await cartModel.findOne({user:req.user._id})
    cart.discount = coupon.discount;
    cart.totalPriceAfterDiscount = (cart.totalPrice-(cart.totalPrice * coupon.discount)/100).toFixed(2)
    await cart.save()
    res.status(200).json({cart});
});


//to get all coupons

export const getUserCart =catchAsyncError(async(req,res)=>{
        let Cart = await cartModel.findOne({user:req.user._id})
        res.status(200).json({result:Cart.cartItems.length,Cart:Cart.cartItems})
})

