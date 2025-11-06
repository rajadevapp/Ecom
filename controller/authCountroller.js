var userModel = require('../model/userModel');
var customer = require('../model/customer');
const bcrypt = require("bcryptjs");

exports.login = async (req,res,next) => {
    const {username,password} = req.body;
    try {
        const user = await userModel.findOne({email:username});

        if(!user){
            return res.status(400).json({success:false, message:'Invalid username'});
        }

        const isvalid = await bcrypt.compare(password, user.password);
        if(!isvalid){
            return res.status(400).json({success:false, message:'Invalid password'});
        }
        req.session.userId = user._id;
        req.session.userName = user.username;
        req.session.customerId = user.customer_id;

        return res.json({success:true, message:'logged in successfully',data:user});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}

exports.register = async (req,res,next) => {
    var data = {
        first_name : req.body.first_name,
        last_name : req.body.last_name,
        username : req.body.username,
        phone_number: req.body.phone_number,
        email: req.body.email,
        customer_id:"",
        role:2,
        password: req.body.password,
        confirm_password:req.body.confirm_password,
        address: req.body.address,
        city: req.body.city,
        state: req.body.state,
        is_active:1
    };
    var password = data.password;
    const strongPasswordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{5,}$/;

    if (!strongPasswordRegex.test(password)) {
        return res.status(400).json({success:false, message:"Must contain at least one number and one uppercase and lowercase letter and a special character"});
    }
    if(password != data.confirm_password){
        return res.status(400).json({success:false, message:'Password and confirm password is mismatch'});
    }

    try {
        data.password = await bcrypt.hash(password,10);
        var userData = await userModel.create(data);

        var customerData = await customer.create(data);
        await userModel.findByIdAndUpdate( userData._id,{$set: {customer_id: customerData._id}} , { new: true });
        await customer.findByIdAndUpdate( customerData._id,{$set: {user_id: userData._id}} , { new: true });

        return res.json({success:true, message:'user registered successfully'});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}

exports.logout = (req,res) => {
    req.session.destroy((error)=>{
        if(error){
            console.log("Error in LOGOUT session destroy ",error);
            res.status(500).send("Internal server error");
        }
    });
    return res.json({success:true, message:'User logout successfully'});
}
