import UserMessage from "../model/userMessage.js";
import Conversation from "../model/Conversation.js";

export const newUserMessage = async(req,res)=>{
    try{
        const newMessage = new UserMessage(req.body);
        console.log("newMessage object of controller:",newMessage)
        const messageSave = await newMessage.save();
        console.log("Saved newUserMessager to DB",messageSave)
        // yaha id print karo
        console.log("newuseMessage object id of controller:", newMessage._id);

        await Conversation.findByIdAndUpdate(
            req.body.conversationId,
        { $set:{message:req.body.text}}
    )
        res.status(200).json("User message saved successfully");
    }catch(error){
        res.status(500).json({error:error.message});
    }
} 
export const getMessages = async(request,response)=>{
   try{
const messages = await UserMessage.find({conversationId:request.params.id})
console.log("GET MEASSAGE OF CONTROLLER",messages)
return response.status(200).json(messages);
   }catch(error){
return response.status(500).json(error.message)
   }
}