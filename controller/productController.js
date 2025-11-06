const fs = require('fs-extra');
var path = require('path');
const product = require('../model/product');
const productCategory = require('../model/productCategory');
const addToCart = require('../model/addtocart');

exports.list = async (req, res, next) =>{

    const product_name = req.query.product_name;
    const product_category_name = req.query.product_category_name;
    var filter = {};
    var list = [];

    if(product_name != '' && product_name != undefined){
        filter.product_name = { 
            $regex: product_name, 
            $options: 'i' 
        }
    }
    if(product_category_name != '' && product_category_name != undefined){
        filter.product_category_name = product_category_name;
    }

    const productData = await product.find(filter).sort({_id:-1});
    if(productData.length > 0){
        list = productData;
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
async function productCategoryDuplicateChecking(product_category_id){
    const producatCategoryData = await productCategory.findById(product_category_id);
    return producatCategoryData.name;
}
function productData(req,product_category_name,type){
    let data = {
        product_name : req.body.product_name,
        product_category_id:req.body.product_category_id,
        product_price:req.body.product_price,
        product_category_name:product_category_name,
        in_stock: req.body.in_stock,
        discription: req.body.discription
    };
    if(type == 'add'){
        data.is_active = 1;
    }
    return data;
}
exports.save = async (req, res, next) =>{
    var product_category_name='';
    var product_image_path = req.body.product_image_path;

    try{
        product_category_name = await productCategoryDuplicateChecking(req.body.product_category_id);
    }catch(e){
        return res.status(400).json({success:false, message:'Product category not found'});
    }
    var data = productData(req,product_category_name,'add');
    try{
        var productSaveData = await product.create(data);
    }
    catch(e){
        console.log(e);
        return res.status(400).json({success:false, message:'Product not save properly'});
    }

    if(product_image_path){
        const projectDir = process.cwd();
        product_image_path = path.join(projectDir,product_image_path);
        var fileName = path.basename(product_image_path);
        var product_path = '/images/product/'+productSaveData._id+'/'+fileName;
        var newPath = path.join(projectDir,product_path);
        try{
            console.log(fileName);
            await fs.move(product_image_path, newPath, { overwrite: true });
            await product.findByIdAndUpdate( productSaveData._id,{product_image_path: product_path});
        }catch(e){
            console.log(e);
            return res.status(400).json({success:false, message:'Product image not save properly'});
        }
    }
    return res.json({
        success: true,
        message: "Product category added successfully"
    });
}

exports.update = async (req, res, next) =>{
    const id = req.params.id;
    var product_category_name='';
    var product_image_path = req.body.product_image_path;
    try{
        product_category_name = await productCategoryDuplicateChecking(req.body.product_category_id);
    }catch(e){
        return res.status(400).json({success:false, message:'Product category not found'});
    }

    var data = productData(req,product_category_name,'update');
    try{
        var producatUpdateData = await product.findByIdAndUpdate( id,data);
        if(!producatUpdateData){
            return res.status(400).json({success:false, message:'Product found'});
        }
    }
    catch{
        return res.status(400).json({success:false, message:'Product not updated properly'});
    }
    if((product_image_path) && (producatUpdateData.product_image_path != product_image_path)){
        const projectDir = process.cwd();
        product_image_path = path.join(projectDir,product_image_path);
        var fileName = path.basename(product_image_path);
        var product_path = '/images/product/'+producatUpdateData._id+'/'+fileName;
        var newPath = path.join(projectDir,product_path);
        try{
            console.log(fileName);
            await fs.move(product_image_path, newPath, { overwrite: true });
            await product.findByIdAndUpdate( producatUpdateData._id,{product_image_path: product_path});
        }catch(e){
            console.log(e);
            return res.status(400).json({success:false, message:'Product image not save properly'});
        }
    }
    return res.json({
        success: true,
        message: "Product updated successfully"
    });
}

exports.view = async (req, res, next) =>{
    const id = req.params.id;
    try{
        const producatData = await product.findById(id);
        return res.json({
            success: true,
            data: producatData
        });
    }catch(e){
        return res.status(400).json({success:false, message:'Product not found'});
    }
}

exports.stockUpdate = async (req,res,next) =>{
    const id = req.params.id;
    try{
        var producatUpdateData = await product.findByIdAndUpdate( id,{in_stock:req.body.in_stock});
        if(!producatUpdateData){
            return res.status(400).json({success:false, message:'Product found'});
        }
        res.json({
            success: true,
            message: "Product stock updated successfully"
        });
    }
    catch{
        return res.status(400).json({success:false, message:'Product stock not updated properly'});
    }
}

exports.addToCart = async (req,res,next) => {
    const user_id = req.session.userId;
    var data = {
        user_id: user_id,
        product: req.body.product,
        is_active:1
    }
    var product_ids = data.product.product_id;
    for (const product_id of product_ids) {
        try{
            const productData = await product.findById(product_id);
            if(!productData){
                return res.status(400).json({success:false, message:'Product not found'});    
            }
        }catch(e){
            return res.status(400).json({success:false, message:e.message});
        }
    }
    try{
        await addToCart.create(data);
        return res.json({
            success: true,
            message: "Product successfully added to your cart"
        });
    }
    catch{
        return res.status(400).json({success:false, message:'Product not added to your cart'});
    }
}

exports.getAddToCartDetails = async (req,res,next) => {

    const user_id = req.session.userId;
    const addToCartData = await addToCart.find({user_id:user_id}).sort({_id:-1});
    if(addToCartData.length > 0){
        return res.json({
            success: true,
            list: addToCartData
        });
    } else {
        return res.json({
            success: true,
            message:"No data found"
        });
    }
}