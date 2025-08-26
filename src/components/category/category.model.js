import {Schema,model} from "mongoose";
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
    image:String
},{timestamps:true})
schema.post('init',(doc)=>{
    if(doc.image){
    doc.image="http://localhost:3000/category/"+doc.image
    }
})
export default model('category',schema)