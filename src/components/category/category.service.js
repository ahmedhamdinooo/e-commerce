import CategoryModel from './category.model.js'
import * as factory from '../handlers/handel.factory.js'

// to add new category
export const createCategory = factory.createOne(CategoryModel)
// to get all categories
export const getallCategories=factory.getall(CategoryModel)
// to get specific categories
export const getCategory=factory.getbyid(CategoryModel)
// to update specific categories
export const updateCategory=factory.Updateone(CategoryModel)
// to delete specific categories
export const deleteCategory=factory.deleteone(CategoryModel)
