import Conversation from  "../model/Conversation.js";

export const newConversation = async(request,response) => {
     try{
const senderId = request.body.senderId;

const receiverId = request.body.receiverId;
console.log("receiverId newConversation",receiverId)
const exist = await Conversation.findOne({members:{$all:[receiverId,senderId]}});
if(exist){
    return response.status(200).json('Conversation Already exist')
}
const newConversation = new Conversation({
    members:[senderId,receiverId]
})
await newConversation.save(); 
return response.status(200).json("conversation saved successfully")
     }catch(error){
return response.status(500).json(error.message)
     }
}

export const getConversation = async (request,response)=>{
try{
     const senderId = request.body.senderId;
     console.log("SenderId getConversation",senderId)
     const receiverId = request.body.receiverId;
     console.log("receiverId getConversation",senderId)
     
let conversation = await Conversation.findOne({members:{$all:[receiverId,senderId]  }})
console.log("conversation in getConversation",conversation)
  return response.status(200).json(conversation);
}catch(error){
return response.status(500).json("data wast not getConversation",error.message)
}
}
