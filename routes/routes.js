import express from  'express';
import {addUser,getUsers} from  "../controller/user-controller.js";
import { newConversation, getConversation } from '../controller/conversation-controller.js';
import { uploadFile} from '../controller/images-controller.js';
import upload from '../utils/upload.js';
import { getImage} from '../controller/images-controller.js';
import { newUserMessage,getMessages} from '../controller/userMessageController.js';



 const routes = express.Router();
routes.post("/ituser",addUser);
 routes.get("/users",getUsers);

routes.post("/conversation/add",newConversation)
routes.post("/conversation/get",getConversation)

//routes.post("/updateText/text",newText);
routes.post("/userMessage/user",newUserMessage)
routes.get("/message/get/:id",getMessages);
routes.post("/userfile/userupload", upload.single("file"), uploadFile);
routes.get("/file/:filename", getImage)
export default routes; 