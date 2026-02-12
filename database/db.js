import mongoose from 'mongoose'
import dotenv from 'dotenv';
dotenv.config();


const dbConnect =  async() => {
const DB_USERNAME = process.env.DB_USERNAME;
const DB_PASSWORD = process.env.DB_PASSWORD;
const DATABASE_URL=`mongodb+srv://${DB_USERNAME}:${DB_PASSWORD}@cluster0.z2cvr.mongodb.net/myDatabaseCRUD2`;
console.log(DATABASE_URL)
      try{
        await mongoose.connect(DATABASE_URL)
        console.log("DB Connection Successfully")
      } catch(error){
        console.log("DB IS NOT CONNECT");
        console.log(error)
        process.exit(1)
      }
}
export default dbConnect;