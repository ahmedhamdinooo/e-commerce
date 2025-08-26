    import multer from 'multer'
    import env from "../../config/config.js";
    import fs from 'fs'
    import { AppError } from './AppError.js';

        
    let options=(folderName)=>{
    const storage = multer.diskStorage({})

    function fileFilter (req, file, cb) {
    if(file.mimetype.startsWith('image')){
        cb(null, true)
    }else{
    cb(new AppError("images only",400), false)
    }

    }
    const upload = multer({ storage,fileFilter })
    return upload
    }
    export const fileUpload=(fieldName,folderName)=> options(folderName).single(fieldName)
    export const fileUploadmix=(arrayofFields,folderName)=> options(folderName).fields(arrayofFields)
