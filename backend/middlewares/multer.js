import multer from 'multer'
import path from 'path'

const storage = multer.diskStorage({
  
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + path.extname(file.originalname)
    cb(null, uniqueName)
  }
})

const fileFilter = (req, file, cb) => {
  console.log("📂 FILE RECEIVED:", file.originalname)
  cb(null, true)
}

const upload = multer({
  storage,
  fileFilter
})

export default upload