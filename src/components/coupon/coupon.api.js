import express from 'express'
import { allowedTo, ProtectedRoutes } from '../user/user.auth.js';
import { createcoupon, deletecoupon, getallcoupon, getcoupon, updatecoupons } from './coupon.service.js';

const router = express.Router();
router.use(ProtectedRoutes,allowedTo("user"))
router.route("/")
.post(createcoupon)
.get(getallcoupon)
router.route("/:id")
.get(getcoupon)
.put(updatecoupons)
.delete(ProtectedRoutes,allowedTo("admin","user"),deletecoupon)


export default router

