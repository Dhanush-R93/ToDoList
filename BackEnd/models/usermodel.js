const mongoose=require("mongoose");
mongoose.connect("mongodb://localhost:27017/todolist");
const schema=new mongoose.Schema(
    {
        name:String,
        password:String,
        list:Array
    }
);
const userModel=mongoose.model("user",schema,"user");
module.exports=userModel;