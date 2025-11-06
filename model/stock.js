const mongoose = require("mongoose");
const stockSchema = new mongoose.Schema({
    name:{type:String, required:true},
    discription:{type:String},
    is_active:{type:Number}
},
{timestamps: true});

const Stock = mongoose.model('Stock',stockSchema,"tbl_product_category");
module.exports = Stock;
