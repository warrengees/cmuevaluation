const path = require('path');
const fs = require('fs-extra');
const myLog =require('../custom_modules/cusLog');
var CommonFileJs = {

    uploadlogo:function(req, res,next) {
        var imgSize = req.files.size;
        var imgPath = req.files.path;
        var img=fs.readFileSync(req.files.path);
        var encode_image = img.toString('base64');
        // Define a JSONobject for the image attributes for saving to database
         
        var finalLogoImg = {
             contentType: req.file.mimetype,
             data:  new Buffer(encode_image, 'base64'),
             imgUrl:imgPath,
             imgSize:imgSize
          };
          return finalLogoImg;
    
        },
    deletefiles:function(tmpDirPath,tmpPrefix){

        fs.readdir(tmpDirPath, (err, files) => {
            if (err) {
                myLog.error('Error reading directory -> '+err);
                return;
            }
        
            files.forEach(file => {
                if (file.startsWith(tmpPrefix)) { // Checks if the filename starts with the prefix
                    const filePath = path.join(tmpDirPath, file);
                    fs.unlink(filePath, (err) => {
                        if (err) {
                            myLog.error('Error deleting file ->'+filePath +err);
                        } else {
                            myLog.info('Deleted -> '+filePath);
                        }
                    });
                }
            });
        });

    },
    



}
module.exports = CommonFileJs;