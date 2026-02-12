import User from "../model/User.js"

const addUser = async(request,response) => {
console.log("User data received",request.body);

try{
let exist = await User.findOne({ sub:request.body.sub})
if(exist){
     console.log("⚠️ User already exists in DB:", exist);
   return response.status(200).json({msg:"User already exist"})
}
const newUser = new User(request.body)
await newUser.save();
console.log("✅ New user saved to DB:", newUser);
return response.status(200).json(newUser);

}catch(error){
console.error("❌ Error while saving user:", error.message);
return response.status(500).json(error.message,"DATA is not get");
}
}
export const  getUsers = async(request,response) => {
  try{
   const users =  await User.find({})
   return response.status(200).json(users)
  }catch(error){
      return response.status(500).json(error.message)
  }
}
export {addUser};