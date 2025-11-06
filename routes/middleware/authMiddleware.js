exports.authMiddleware = (req,res,next) => {
    try{
        if(!req.session.userId){
            return res.status(400).json({success:false, message:'session expired, please again login'});
        }
        next();
    }
    catch{
        return res.status(400).json({success:false, message:'session expired, please again login'});
    }
}