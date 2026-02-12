 import multer from 'multer';
 import {GridFsStorage} from 'multer-gridfs-storage';
import dotenv from 'dotenv';
dotenv.config();
const USERNAME = process.env.DB_USERNAME;
const PASSWORD = process.env.DB_PASSWORD;


 const storage = new GridFsStorage({
    url:`mongodb+srv://${USERNAME}:${PASSWORD}@cluster0.z2cvr.mongodb.net/myDatabaseCRUD2`,
   options: {useUnifiedTopology:true, useNewUrlParser:true},
  
   file: (request,file) => {
    const match = ["image/png","image/jpeg"];
    if(match.indexOf(file.mimeType) === -1){
        return `${Date.now()}-file-${file.originalname})`
    }
    return{
        bucketName:"photos",
        filename:`${Date.now()}-file-${file.originalname}`
    }
   }
 })
  console.log("Storage in Upload",storage)
 export default multer({storage})