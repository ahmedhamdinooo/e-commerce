import express from 'express'
import { allowedTo, ProtectedRoutes } from '../user/user.auth.js';
import { addproductToCart, Applycopoun, getUserCart, removeProductFromCart, UpdateQuantity } from './cart.service.js';

const router = express.Router();
router.use(ProtectedRoutes,allowedTo("user"))
router.route("/")
.post(addproductToCart)
.delete(removeProductFromCart)
.put(UpdateQuantity)
.get(getUserCart)
router.post('/applycoupon',Applycopoun)


export default router

