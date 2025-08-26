import { v2 as cloudinary } from "cloudinary";
import env from "../../config/config.js";

// Configuration
    cloudinary.config({
    cloud_name: "dlosicse0",  //process.env.CLOUDINARY_CLOUD_NAME,
    api_key:"635461383176677",  // process.env.CLOUDINARY_API_KEY,
    api_secret:"Svwie_BxqPOHQr79ukSw4zUYhyM",  // process.env.CLOUDINARY_API_SECRET,
});

export default cloudinary;


