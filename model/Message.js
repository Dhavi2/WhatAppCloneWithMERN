import mongoose from 'mongoose'
const MessageSchema = new mongoose.Schema({
    conversationId:{
       type:String,
       required:true
    },
    senderId:{
        type:String,
        required:true
    },
    receiverId:{
        type:String,
        required:true
    },
    value:{
        type:String,
        required:true
    },
    type:{
        type:String,
         default:"text"
    }
}, 
{
    timestamps:true
}
)
const Message = mongoose.model("Message",MessageSchema)
export default Message