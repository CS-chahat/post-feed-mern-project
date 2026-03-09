const mongoose=require("mongoose");
const postSchema=new mongoose.Schema({
    image:String,
    caption:String
})
const postModel=mongoose.model("post",postSchema);
//post is collection ka naam hota h 
//cluster ke andr database ke andr collection ke andr different documents hote h...
module.exports=postModel;