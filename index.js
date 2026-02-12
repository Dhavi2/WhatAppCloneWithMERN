import express from  'express';
import cors from "cors";
import bodyParser from "body-parser"
import routes from "./routes/routes.js";
import dotenv from 'dotenv';
const app = express();
dotenv.config();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}))
app.use("/",routes)
const PORT = 8000;
import dbConnect from './database/db.js';
 /*const DB_USERNAME = process.env.DB_USERNAME;
const DB_PASSWORD = process.env.DB_PASSWORD;
const DATABASE_URL=`mongodb+srv://${DB_USERNAME}:${DB_PASSWORD}@cluster0.z2cvr.mongodb.net/myDatabaseCRUD2`;*/
dbConnect()
app.listen(PORT,()=>console.log(`Server is Running on Port ${PORT}`))