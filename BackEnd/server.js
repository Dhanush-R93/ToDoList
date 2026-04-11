const dotenv = require("dotenv");

dotenv.config({
  path: `.env.${process.env.NODE_ENV || "development"}`
});
const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
const userModel=require("./models/usermodel")
const app=express();
app.use(express.json());
app.use(cors());
app.post("/register",async (req,res)=>
{
  const{name,password,repassword}=req.body;
  console.log(req.body);
  
  const isAvailable=await userModel.exists({name,password});
  if(isAvailable)
    return res.json({status:true,content:"Already You have account in TodoList , Login and use"});
  if(password.length<5)
    return res.json({status:false,content:"Password Length should be greater than are equal to 5"});
  if(password!==repassword)
    return res.json({status:false,content:"Password mismatch"});
   userModel.create(req.body).
   then(result=>res.json({status:true,content:"Successfully Account created"})).
   catch(err=>res.send(err));

})

app.get("/login",async(req,res)=>
{
  const isAvailable =await userModel.exists({name:req.query.name,password:req.query.password});

  
    if(!isAvailable)
   {
    return res.json({status:false,result:"You don't have account in ToDo List. Please Register and Login"})
  }
  const arr=await userModel.find(req.query).select("-_id list name");
  return res.json({status:true,result:arr[0].list})
})
app.patch('/addTask',async(req,res)=>
{
  const val= req.body.data.currentTask;
  const user=req.body.data.user;
 userModel.findOneAndUpdate(user,{$push:{"list":val}},{new:true})
 .then(result=>res.send(result.list)
 ).catch(err=>res.send(err))  
})
app.delete("/deleteTask",async(req,res)=>
{
  const{user,task}=req.body;
  userModel.findOneAndUpdate(user,{$pull:{"list":task}},{new:true})
  .then(result=>res.send(result.list)
  )
  .catch(err=>res.json(err))
})
app.get("/getTask",async(req,res)=>
{
  const{name,password}=req.query;
  
  userModel.findOne({name,password})
  .then(result=>res.send(result.list)
  )
  .catch(err=>res.send(err))
})
app.patch("/updateTask",async(req,res)=>
{
  const {user,list}=req.body.data;
  
  userModel.findOneAndUpdate(user,{$set:{"list":list}},{new:true})
  .then(result=>res.send(result.list)
  )
  .catch(err=>res.json(err))
})
if (process.env.NODE_ENV !== "test") {
  app.listen(4000, () => console.log("Server running"));
}

module.exports = app;