var express = require('express');
var router = express.Router();
var path = require('path');
const fs = require('fs-extra');
var {list,save,view,update,stockUpdate,addToCart,getAddToCartDetails} = require('../../controller/productController');
var {authMiddleware} = require('../middleware/authMiddleware');

router.get('/list',authMiddleware, list);
router.post('/save',authMiddleware, save);
router.get('/view/:id',authMiddleware, view);
router.post('/update/:id',authMiddleware, update);
router.post('/stockUpdate/:id',authMiddleware, stockUpdate);
router.post('/addToCart',authMiddleware, addToCart);
router.get('/addToCart/list',authMiddleware, getAddToCartDetails);

module.exports = router;