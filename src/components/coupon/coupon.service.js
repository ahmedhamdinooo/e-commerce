import couponModel from './coupon.model.js'
import * as factory from '../handlers/handel.factory.js'


//to add new coupons
export const createcoupon = factory.createOne(couponModel)


// to get all coupons
export const getallcoupon=factory.getall(couponModel)

// to get specific coupons
export const getcoupon=factory.getbyid(couponModel)

// to update specific coupons
export const updatecoupons=factory.Updateone(couponModel)



// to delete specific coupons
export const deletecoupon=factory.deleteone(couponModel)
