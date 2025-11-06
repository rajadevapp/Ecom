const order = require('../model/order');
const product = require('../model/product');

exports.list = async (req, res, next) =>{

    const product_name = req.query.product_name;
    var filter = {};
    var list = [];

    if(product_name != '' && product_name != undefined){
        filter.product_name = { 
            $regex: product_name, 
            $options: 'i' 
        }
    }
    filter.customer_id = req.session.customerId;

    const orderData = await order.find(filter).sort({_id:-1});
    if(orderData.length > 0){
        list = orderData;
        return res.json({
            success: true,
            list: list
        });
    } else {
        return res.json({
            success: true,
            message:"No data found"
        });
    }
}

exports.orderSave = async (req,res,next) => {

    var product_id = req.body.product_id;
    var data = {
        product_id:product_id,
        price:req.body.price,
        pay_type: req.body.pay_type,
        customer_id: req.session.customerId,
        phone_number: req.body.phone_number,
        email: req.body.email,
        address: req.body.address,
        city: req.body.city,
        state: req.body.state,
        is_active:1
    };

    try{
        const orderData = await product.findById(product_id).select('product_name in_stock');
        data.product_name = orderData.product_name;
        if(orderData.in_stock <= 0){
            return res.status(400).json({success:false, message:'Product is out of stock'});
        }
    }catch(e){
        return res.status(400).json({success:false, message:'Product not found'});
    }

    try{
        await order.create(data);
        await product.findByIdAndUpdate( product_id,{ $inc: { in_stock: -1 } }, { new: true, runValidators: true });
    }
    catch(e){
        console.log(e);
        return res.status(400).json({success:false, message:'Order not save properly'});
    }
    try{
        
    } catch(e){
        return res.status(400).json({success:false, message:'mail not sent properly'});
    }
    return res.json({
        success: true,
        message: "Order added successfully"
    });
}

exports.view = async (req, res, next) =>{
    const id = req.params.id;
    try{
        const orderData = await order.findById(id);
        return res.json({
            success: true,
            data: orderData
        });
    }catch(e){
        return res.status(400).json({success:false, message:'Order not found'});
    }
}