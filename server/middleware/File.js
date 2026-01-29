const multer = require('multer');
const path = require('path')
const { v4: uuidv4 } = require('uuid');


const imageStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "public/uploads")
    },
    filename: (req, file, cb) => {
        // const uniqName = Date.now() + '-' + Math.round( Math.random() * 1E9 )
        const uniqName = uuidv4(); // generate UUID
        cb(null, uniqName + path.extname(file.originalname));
    }    
})

const upload = multer({ storage: imageStorage });


module.exports = upload;
