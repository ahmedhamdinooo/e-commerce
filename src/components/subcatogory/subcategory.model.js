import {Schema,Types,model} from "mongoose";
const schema=Schema({
    name:{
        type:String,
        requried:[true,'category name required'],
            trim:true,
            unique:[true, 'category name unique'],
            minlength:[2,'too short category name'],
    },
    slug:{
        type:String,
        lowercase:true,
    },
    category:{
        type:Types.ObjectId,
        ref:'category'

    }
},{timestamps:true})
export default model('subcategory',schema)