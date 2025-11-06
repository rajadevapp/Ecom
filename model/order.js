const mongoose = require("mongoose");
const orderSchema = new mongoose.Schema({
    product_id:{type:String},
    product_name:{type:String},
    price:{type:Number},
    phone_number:{type:String, required:true},
    pay_type:{type:String},
    email:{type:String},
    customer_id:{type:String},
    address:{type:String},
    city:{type:String},
    state:{type:String},
    is_active:{type:Number},
},
{timestamps: true});

const order = mongoose.model('Order',orderSchema,"tbl_order")
module.exports = order;
