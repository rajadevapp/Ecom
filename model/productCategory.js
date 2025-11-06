const mongoose = require("mongoose");
const productCategorySchema = new mongoose.Schema({
    name:{type:String, required:true},
    discription:{type:String},
    is_active:{type:Number}
},
{timestamps: true});

const productCategory = mongoose.model('ProductCategory',productCategorySchema,"tbl_product_category");
module.exports = productCategory;
