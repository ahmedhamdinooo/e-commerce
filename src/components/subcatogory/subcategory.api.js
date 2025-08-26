import express from 'express'
import { createsubCategory, deletesubCategory, getallsubCategories,  getsubCategory, updatesubCategory } from './subcategory.service.js';
import { allowedTo, ProtectedRoutes } from '../user/user.auth.js';
const router = express.Router({mergeParams:true});
router.route("/")
.post(ProtectedRoutes,allowedTo("admin"),createsubCategory)
.get(getallsubCategories)
router.route("/:id")
.get(getsubCategory)
.put(ProtectedRoutes,allowedTo("admin"),updatesubCategory)
.delete(ProtectedRoutes,allowedTo("admin"),deletesubCategory)


export default router