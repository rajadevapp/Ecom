const path = require("path");
exports.fileDownload = (filename) => {
    const filepath = path.join(process.cwd(),"../","uploads",filename);
    console.log(filepath);

    return filepath;
  }