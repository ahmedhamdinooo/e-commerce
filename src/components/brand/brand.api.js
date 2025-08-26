import express from 'express'
import { createBrand, deleteBrand, getallBrand, getBrand, updateBrands } from './brand.service.js';
import { fileUpload } from '../../utils/fileUploads.js';
import { allowedTo, ProtectedRoutes } from '../user/user.auth.js';

const router = express.Router();
router.route("/")
.post(ProtectedRoutes,allowedTo("admin"),fileUpload('image'),createBrand)
.get(getallBrand)
router.route("/:id")
.get(getBrand)
.put(ProtectedRoutes,allowedTo("admin"),fileUpload('image'),updateBrands)
.delete(ProtectedRoutes,allowedTo("admin"),deleteBrand)


export default router

