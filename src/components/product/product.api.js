import express from 'express'
import { createProduct, deleteProduct, getallProduct, getProduct, updateProducts } from './product.service.js';
import { fileUploadmix } from '../../utils/fileUploads.js';
import { allowedTo, ProtectedRoutes } from '../user/user.auth.js';
const router = express.Router();
let fields =[{name:'imageCover',maxCount:1},{name:'images',maxCount:8}]
router.route("/")
.post(ProtectedRoutes,allowedTo("admin"),fileUploadmix(fields,'product'),createProduct)
.get(getallProduct)
router.route("/:id")
.get(getProduct)
.put(ProtectedRoutes,allowedTo("admin"),fileUploadmix(fields,'product'),updateProducts)
.delete(ProtectedRoutes,allowedTo("admin"),deleteProduct)


export default router

