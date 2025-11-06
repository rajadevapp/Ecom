var express = require('express');
var {orderSave,list,view} = require('../../controller/orderController');
var {authMiddleware} = require('../middleware/authMiddleware');
var router = express.Router();

router.post('/save',authMiddleware, orderSave);
router.get('/list',authMiddleware, list);
router.get('/view/:id',authMiddleware, view);

module.exports = router;