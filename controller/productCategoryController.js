const productCategory = require('../model/productCategory');

exports.productCategoryList = async (req, res, next) =>{

    const name = req.query.name;
    var filter = {};
    var list = [];

    if(name != '' && name != undefined){
        filter.name = { 
            $regex: name, 
            $options: 'i' 
        }
    }

    const productCategoryData = await productCategory.find(filter).sort({_id:-1});
    if(productCategoryData.length > 0){
        list = productCategoryData;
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

exports.save = async (req, res, next) =>{
    var data = {
        name : req.body.name,
        discription: req.body.discription,
        is_active:1
    };
    try{
        await productCategory.create(data);
        res.json({
            success: true,
            message: "Product category added successfully"
        });
    }
    catch{
        return res.status(400).json({success:false, message:'Produd category not save properly'});
    }
}

exports.update = async (req, res, next) =>{
    const id = req.params.id;
    var data = {
        name : req.body.name,
        discription: req.body.discription
    };
    try{
        var producatCategoryUpdateData = await productCategory.findByIdAndUpdate( id,data);
        if(!producatCategoryUpdateData){
            return res.status(400).json({success:false, message:'Produd category not found'});
        }
        res.json({
            success: true,
            message: "Product category updated successfully"
        });
    }
    catch{
        return res.status(400).json({success:false, message:'Produd category not updated properly'});
    }
}

exports.view = async (req, res, next) =>{
    const id = req.params.id;
    try{
        const producatCategoryData = await productCategory.findById(id);
        return res.json({
            success: true,
            data: producatCategoryData
        });
    }catch(e){
        return res.status(400).json({success:false, message:'Produd category not found'});
    }
}