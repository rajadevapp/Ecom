var express = require('express');
var router = express.Router();
const multer = require("multer");
const path = require("path");
var {fileDownload} = require('../controller/commonController');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
      cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
      cb(null, file.originalname);
  }
});

const upload = multer({
  storage: storage
}).single('myFile');

// POST route to handle the file upload
router.post('/upload', (req, res) => {
  upload(req, res, (err) => {
      if (err instanceof multer.MulterError) {
          return res.status(500).send(err.message);
      } else if (err) {
          return res.status(500).send(err.message);
      }
      if (!req.file) {
          return res.status(400).send('No file selected.');
      }

      return res.json({success:true, filepath:'uploads/'+req.file.filename});
  });
});

router.get("/download",(req,res)=>{

  const filepath = path.join(process.cwd(),req.query.filepath);

  res.download(filepath,(err)=>{
    if(err){
      res.status(404).send("File not found"+filepath);
    }
  });
});

module.exports = router;
