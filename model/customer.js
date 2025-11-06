const mongoose = require("mongoose");
const customerSchema = new mongoose.Schema({
    first_name:{type:String, required:true},
    last_name:{type:String},
    phone_number:{type:String, required:true},
    email:{type:String, required:true},
    user_id:{type:String},
    address:{type:String},
    city:{type:String},
    state:{type:String},
    is_active:{type:Number},
},
{timestamps: true});

// customerSchema.set('toJSON', {
//     virtuals: true, 
//     transform: (doc, ret) => {
//       ret.id = ret._id.toString(); 
//       delete ret._id;
//       delete ret.__v;
//     }
// });

const customer = mongoose.model('Customer',customerSchema,"tbl_customer")
module.exports = customer;
