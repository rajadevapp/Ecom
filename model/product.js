const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
    product_name:{type:String, required:true},
    product_category_id:{type:String,required:true},
    product_category_name:{type:String, required:true},
    product_price:{type:String, required:true},
    in_stock:{type:Number},
    product_image_path:{type:String},
    discription:{type:String},
    is_active:{type:Number}
},
{timestamps: true});

const product = mongoose.model('Product',productSchema,"tbl_product");
module.exports = product;
