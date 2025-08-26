import express from 'express'
import { allowedTo, ProtectedRoutes } from '../user/user.auth.js';
import { createReview, deleteReview, getallReview, getReview, updateReviews } from './review.serice.js';

const router = express.Router();
router.route("/")
.post(ProtectedRoutes,allowedTo("user"),createReview)
.get(getallReview)
router.route("/:id")
.get(getReview)
.put(ProtectedRoutes,allowedTo("user"),updateReviews)
.delete(ProtectedRoutes,allowedTo("admin","user"),deleteReview)


export default router

