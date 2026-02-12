import grid from 'gridfs-stream';
import mongoose from 'mongoose';


const url = "http://localhost:8000"
let gfs,gridFsBucket;
const conn = mongoose.connection;
conn.once('open',()=>{
   gridFsBucket = new mongoose.mongo.GridFSBucket(conn.db,{
      bucketName:"photos"
   });
   gfs = grid(conn.db, mongoose.mongo);
   gfs.collection('photos')
})


export const uploadFile = async(request,response) => {
   console.log("Request File is uploadFile",uploadFile)
 if(!request.file){
    return response.status(404).json("File not found");
 }
 const imageUrl = `http://localhost:8000/files/${request.file.filename}`; 
 console.log("Image Url",imageUrl)
 return response.status(200).json(imageUrl);
} 


/*upload Image*/
export const getImage = async(request,response) => {
   try{
const file = await gfs.files.files.findOne({filename:request.params.filename});
const readStream = gridFsBucket.OpenDownLoadStream(file._id);
readStream.pipe(response)
   }catch(error){
      return response.status(500).json(error.message)
   }
}