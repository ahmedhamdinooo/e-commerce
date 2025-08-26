import {Schema,Types,model} from "mongoose";
const schema=Schema({
    name:{
        type:String,
        requried:[true,'product name required'],
            trim:true,
            unique:[true, 'product name unique'],
            minlength:[2,'too short product name'],
    },
    slug:{
        type:String,
        lowercase:true,
    },
    description:{
            type:String,
            requried:[true,'product description required'],
            trim:true,
            minlength:[10,'too short product description'],
    },
    quantity:{
            type:Number,
            requried:[true,'product description required'],
            default:0
    },
    price:{
            type:Number,
            requried:[true,'product price required'],
    },
    priceAfterDiscount:{
            type:Number,
            requried:[true,'product price after discount required'],
    },
    sold:{
            type:Number,
            requried:[true,'product sold required'],
            default:0
    },
    colors:[String],

    images:[String],
    imageCover:String,
    category:{
        type:Types.ObjectId,
        ref:"category",
        requried:[true,'product category required'],
    },
    subcategory:{
        type:Types.ObjectId,
        ref:"subcategory",
        requried:[true,'product subcategory required'],
    },
    brand:{
        type:Types.ObjectId,
        ref:"brand",
        requried:[true,'product brand required'],
    },
    ratingAverage:{
        type:Number,
        min:[1,'ratingAverage must be greater than 1'],
        max:[5,'ratingAverage must be less than 5'],
    },
    ratingCount:{
        type:Number,
        default:0
    },
},{timestamps:true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
});

// Virtual populate reviews
schema.virtual('reviews', {
    ref: 'review',
    localField: '_id',
    foreignField: 'product'
});



schema.pre(/^find/, function(){
    this.populate('reviews','name');
});

schema.post('init', (doc) => {
    if (doc.imageCover) {
    doc.imageCover = "http://localhost:3000/product/" + doc.imageCover;
    }

    if (doc.images && doc.images.length > 0) {
    doc.images = doc.images.map(elm => "http://localhost:3000/product/" + elm);
    } else {
    doc.images = [];
    }
});

export default model('product',schema)