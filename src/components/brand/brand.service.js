import BrandModel from './brand.model.js'
import * as factory from '../handlers/handel.factory.js'


//to add new Brands
export const createBrand = factory.createOne(BrandModel)


// to get all Brands
export const getallBrand=factory.getall(BrandModel)

// to get specific Brands
export const getBrand=factory.getbyid(BrandModel)

// to update specific Brands
export const updateBrands=factory.Updateone(BrandModel)



// to delete specific Brands
export const deleteBrand=factory.deleteone(BrandModel)
