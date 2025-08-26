import express from 'express'
import { allowedTo, ProtectedRoutes } from '../user/user.auth.js';
import { addtoAddress, getUserAddress, removeFromAddress} from './address.service.js';

const router = express.Router();
router.use(ProtectedRoutes,allowedTo("user"))
router.route("/")
.get(getUserAddress)
.patch(addtoAddress)
.delete(removeFromAddress)



export default router

