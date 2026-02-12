import Message from "../model/Message.js";
import Conversation from "../model/Conversation.js"


export const newText = async (request, response) => {
   
    try {
         const newMessage = new Message(request.body);
        await newMessage.save();
       const updatedConversation =  await Conversation.findByIdAndUpdate(
        request.body.conversationId, 
        { $set:{message: request.body.text} });
        
        console.log("Saved Message:", newMessage);
        console.log("Updated Conversation:", updatedConversation);
       
        response.status(200).json("Message has been sent successfully");
    } catch (error) {
        response.status(500).json(error);
    }

}
// Mesage ko nikalo  save in DB*/

export const getMessages = async(request,response)=>{
   try{
const messages = await Message.find({conversationId:request.params.id})
console.log("Message is getMessages",messages)
return response.status(200).json(messages);
   }catch(error){
return response.status(500).json(error.message)
   }
}