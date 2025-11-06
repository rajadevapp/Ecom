const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    first_name:{type:String, required:true},
    last_name:{type:String},
    username:{type:String, required:true},
    phone_number:{type:String, required:true, unique:true},
    email:{type:String, required:true,unique:true},
    password:{type:String, required:true},
    customer_id:{type:String},
    role:{type:Number},
    address:{type:String},
    city:{type:String},
    state:{type:String},
    is_active:{type:Number},
},
{timestamps: true});

// userSchema.set('toJSON', {
//     virtuals: true, 
//     transform: (doc, ret) => {
//       ret.id = ret._id.toString(); 
//       delete ret._id;
//       delete ret.__v;
//     }
// });
const userModel = mongoose.model('User',userSchema,"tbl_user")
module.exports = userModel;
