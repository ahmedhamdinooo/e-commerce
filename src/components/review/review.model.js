import {Schema,Types,model} from "mongoose";
const schema=Schema({
    title:{
        type:String,
        requried:[true,'review name required'],
        trim:true,
        minlength:[2,'too short review name'],
    },
    user:{
        type:Types.ObjectId,
        ref:"user",
    },
    product:{
        type:Types.ObjectId,
        ref:"product",
    },
    ratingAverage:{
        type:Number,
        min:[1,'ratingAverage must be greater than 1'],
        max:[5,'ratingAverage must be less than 5'],
    },
},{timestamps:true})
schema.pre(/^find/,function(){
    this.populate('user','name')
})
export default model('review',schema)