import mongoose from 'mongoose';
const userMessageSchema = new mongoose.Schema({
   conversationId:{
    type: String,
    required: true,
   // value:String
   },
    senderId: {
    type:String,
    required: true,
   // value:String
  },
     receiverId:{
        type:String,
        required:true
    },
  text:{
    type:String,
   required:true,
   // value:String
  },
   type:{
        type:String,
         default:"text"
    }
}, { timestamps: true });   // yeh createdAt aur updatedAt add karega

const UserMessage = mongoose.model("UserMessage", userMessageSchema);
export default UserMessage;
