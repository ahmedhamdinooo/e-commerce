import {Schema,Types,model} from "mongoose";
const schema=Schema({
    code:{
        type:String,
        requried:[true,'product name required'],
        trim:true,
        unique:[true, 'product name unique'],
    },
    expires:{
        type:Date,
    },
    
    discount:{
        type:Number,
    },
    
},{timestamps:true})
export default model('coupon',schema)