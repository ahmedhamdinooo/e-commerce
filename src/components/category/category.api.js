import express from 'express'
import { createCategory, deleteCategory, getallCategories,getCategory, updateCategory } from './category.service.js';
import routersubcategory from '../subcatogory/subcategory.api.js'
import { fileUpload } from '../../utils/fileUploads.js';
import { allowedTo, ProtectedRoutes } from '../user/user.auth.js';
const router = express.Router();

router.use('/:categoryId/subcategories',routersubcategory)
router.route("/")
.post(ProtectedRoutes,allowedTo("admin"),fileUpload('image','category'),createCategory)
.get(getallCategories)
router.route("/:id")
.get(getCategory)
.put(ProtectedRoutes,allowedTo("admin"),fileUpload('image','category'),updateCategory)
.delete(ProtectedRoutes,allowedTo("admin"),deleteCategory)


export default router