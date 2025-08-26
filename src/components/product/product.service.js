import ProductModel from './product.model.js'
import * as factory from '../handlers/handel.factory.js'

//to add new Products
export const createProduct = factory.createOne(ProductModel)


// to get all Products
export const getallProduct=factory.getall(ProductModel)

// to get specific Products
export const getProduct=factory.getbyid(ProductModel)

// to update specific Products
export const updateProducts=factory.Updateone(ProductModel)



// to delete specific Products
export const deleteProduct=factory.deleteone(ProductModel)
