import express from 'express'
import { allowedTo, ProtectedRoutes } from '../user/user.auth.js';
import { addtowishlist, getUserwishlist, removeFromwishlist } from './wishlist.service.js';

const router = express.Router();
router.use(ProtectedRoutes,allowedTo("user"))
router.route("/")
.get(getUserwishlist)
.patch(addtowishlist)
.delete(removeFromwishlist)



export default router

