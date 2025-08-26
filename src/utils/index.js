
import router_category from '../../src/components/category/category.api.js'
import router_subcategory from '../../src/components/subcatogory/subcategory.api.js'
import router_Brand from '../../src/components/brand/brand.api.js'
import router_Product from '../../src/components/product/product.api.js'
import router_users from '../../src/components/user/user.api.js'
import router_Reviews from '../../src/components/review/review.api.js'
import router_wishlist from '../../src/components/wishlist/wishlist.api.js'
import router_Address from '../../src/components/address/address.api.js'
import router_coupon from '../../src/components/coupon/coupon.api.js'
import router_cart from '../../src/components/cart/cart.api.js'
export const allRequiers=(app)=>{
app.use("/categories",router_category)
app.use("/subcategories",router_subcategory)
app.use("/brands",router_Brand)
app.use("/Products",router_Product)
app.use("/users",router_users)
app.use("/reviews",router_Reviews)
app.use("/wishlist",router_wishlist)
app.use("/address",router_Address)
app.use("/coupon",router_coupon)
app.use("/cart",router_cart)


}