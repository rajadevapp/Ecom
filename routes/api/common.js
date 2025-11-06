var express = require('express');
var router = express.Router();
var {login,logout,register} = require('../../controller/authCountroller');
var {authMiddleware} = require('../middleware/authMiddleware');

/* GET home page. */
router.post('/login', login);
router.post('/register', register);

router.get('/dashbord',authMiddleware,(req,res)=>{
    console.log(`user id ${req.session.userId}`);
    return res.json({success:true, user_id: req.session.userId, user_name: req.session.userName});
});

router.get('/logout', authMiddleware, logout);
module.exports = router;
