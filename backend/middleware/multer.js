import multer from 'multer'
import path from 'path'
import fs from 'fs'

const uploadDir = path.join('uploads')
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir)
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir)
    },
    filename: function (req, file, cb) {
        const ext = path.extname(file.originalname)
        cb(null, `${file.fieldname}-${Date.now()}-${Math.round(Math.random() * 1E9)}${ext}`)
    }
})

const upload = multer({ storage })

// ✅ EXPORT array thay vì single
export default upload
