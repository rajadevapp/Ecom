const mongoose = require("mongoose");
const addToCartSchema = new mongoose.Schema({
    user_id:{type:String, required:true},
    product:{
        product_id:{type:[String]},
        quantity:{type:[Number]}
    },
    is_active:{type:Number}
},
{timestamps: true});

const AddToCart = mongoose.model('AddToCart',addToCartSchema,"tbl_add_to_cart");
module.exports = AddToCart;
