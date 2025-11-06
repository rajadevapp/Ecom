const mongoose = require("mongoose");
const mongourl = process.env.DB_URL;

mongoose.connect(mongourl)
.then(()=>{console.log("Connected to MongoDB successfully")})
.catch((err)=>{console.log("ERROR : "+err);})
module.exports = mongoose;
