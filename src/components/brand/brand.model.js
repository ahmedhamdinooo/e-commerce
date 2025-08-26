import {Schema,model} from "mongoose";
const schema=Schema({
    name:{
        type:String,
        requried:[true,'barnd name required'],
            trim:true,
            unique:[true, 'barnd name unique'],
            minlength:[2,'too short barnd name'],
    },
    slug:{
        type:String,
        lowercase:true,
    },
    image:String
},{timestamps:true})
schema.post('init',(doc)=>{
    if(doc.image){
    doc.image=""+doc.image
    }
})
export default model('brand',schema)