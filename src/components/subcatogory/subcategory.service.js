import subcategoryModel from './subcategory.model.js'
import * as factory from '../handlers/handel.factory.js'
//to add new subcategories
export const createsubCategory = factory.createOne(subcategoryModel)


// to get all subcategories
export const getallsubCategories=factory.getall(subcategoryModel)

// to get specific subcategories
export const getsubCategory=factory.getbyid(subcategoryModel)

// to update specific subcategories
export const updatesubCategory=factory.Updateone(subcategoryModel)



// to delete specific subcategories
export const deletesubCategory=factory.deleteone(subcategoryModel)
