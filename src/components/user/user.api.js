import express from 'express'
import { Changepassword, createuser, deleteuser, getalluser, getuser, updateusers } from './user.service.js';
import { forgotPassword, resetPassword, signin, signup } from './user.auth.js';

const router = express.Router();
router.route("/")
.post(createuser)
.get(getalluser)
router.route("/:id")
.get(getuser)
.put(updateusers)
.delete(deleteuser)
router.patch('/changepassword/:id',Changepassword)
router.post('/signup',signup)
router.post('/signin',signin)
router.post('/forgotPassword', forgotPassword);
router.patch('/resetPassword/:token', resetPassword);


export default router

