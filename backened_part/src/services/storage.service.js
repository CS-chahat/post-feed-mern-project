const ImageKit=require("@imagekit/nodejs");
const imagekit=new ImageKit({
   // privateKey:"private_7xZIgXRu1n99cLCHzl7L37JiLSk="
   privateKey:process.env.IMAGEKIT_PRIVATE_KEY,
})
async function uploadFile(buffer){
    const result=await imagekit.files.upload({
        file:buffer.toString("base64"),
        fileName:"image.jpg"
})
return result;
}
module.exports=uploadFile;