var express = require('express');
var router = express.Router();
var {productCategoryList,save,update,view} = require('../../controller/productCategoryController');
var {authMiddleware} = require('../middleware/authMiddleware');

router.get('/list',authMiddleware, productCategoryList);
router.post('/save',authMiddleware, save);
router.post('/update/:id',authMiddleware, update);
router.get('/view/:id',authMiddleware, view);

module.exports = router;