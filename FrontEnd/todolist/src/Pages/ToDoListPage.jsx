import React, { use, useEffect, useState } from 'react'
import { data, useLocation } from 'react-router-dom'
import axios from 'axios';
const ToDoListPage = () => {

    const location=useLocation();
    const user=location.state.user;
    const [task,setTask]=useState(location.state.list);
    const [currentTask,setCurrentTask]=useState("");
    const [btnName,setBtnName]=useState("ADD");
    const [UpdateDetails,setUpdateDetails]=useState({});
    useEffect(()=>
    {
      axios.get(`${import.meta.env.VITE_API_URL}/getTask`,{params:{name:user.name,password:user.password}})
      .then(result=>setTask(result.data))
    },[])
    const handleAdd=(e)=>
    {
      e.preventDefault();
      console.log(task);
      
      if(btnName==="UPDATE")
      {
         task[UpdateDetails.ind]=currentTask;
         setTask(task);
         console.log(task);
         axios.patch(`${import.meta.env.VITE_API_URL}/updateTask`,{data:{user,list:task}})
         .then(result=>setTask(result.data))
         .catch(err=>console.log(err)
         )
         setCurrentTask("");
         setBtnName("ADD");
      }
      else{
        if(currentTask.length===0)
          return
        setCurrentTask("");
        
      axios.patch(`${import.meta.env.VITE_API_URL}/addTask`,{data:{user,currentTask}})
      .then(result=>setTask(result.data)
      )
      .catch(err=>console.log(err)
      )
      }
    }
    const handleDelete=(e,task)=>
    {
      e.preventDefault();
      axios.delete(`${import.meta.env.VITE_API_URL}/deleteTask`,{data:{user,task}}).
      then(result=>setTask(result.data))
      .catch(err=>console.log(err)
      )
      setCurrentTask("");
      setBtnName("ADD");
    }
    const handleUpdate=(e,ind,curTask)=>
    {
      setBtnName("UPDATE")
      setCurrentTask(curTask);
      setUpdateDetails({ind,curTask});
    }
    const handleCheckBox=(e)=>
    {
      console.log(e.target);
      
    }
  return (
    <div className='h-screen flex flex-col items-center mt-28'>
        <div > 
            <h1 className='text-cyan-500 text-center text-3xl font-bold tracking-wider '>Welcome to ToDoList App</h1>
        </div>
        <div className='bg-white mt-9 rounded-xl px-10 py-6 w-3/4 lg:w-2/5 h-fit space-y-2'>
            <h1 className='text-center text-2xl font-bold mb-5 text-gray-600'>To Do List</h1>
           <div>
            <input type="text" className='border w-3/4 mr-2 py-3 rounded px-4 outline-0'value={currentTask} onChange={e=>setCurrentTask(e.target.value)}/>
           <button className='bg-blue-600 px-4 rounded text-white hover:bg-blue-800 py-3  cursor-pointer' onClick={handleAdd}>{btnName}</button>
           </div>
           <div>
            <h2 className='text-center text-lg font-bold text-green-700'>Task List</h2>
           </div>
           <div className='space-y-5'>
            {
              task.map((task,ind)=>(
                <div className='flex flex-col border py-4 px-4 rounded-xl space-y-4' key={ind}>
                  <div className='text-center text-lg'>
                    Task-{ind+1}
                  </div>
                  <div  className='border py-2 px-4 rounded break-words h-auto '>
                    <input type="checkbox" className='mr-1.5' onClick={e=>handleCheckBox(e)}/>
                   {task}     
                  </div>
                  <div className='flex justify-center mt-2'>
                    <button className=' bg-green-600 rounded px-4 text-white py-1.5 cursor-pointer mr-1 hover:bg-green-800' onClick={(e)=>{handleUpdate(e,ind,task)}}>Update</button>
                    <button className='bg-red-500 px-2 py-1.5 rounded cursor-pointer text-white hover:bg-red-700' onClick={(e)=>{handleDelete(e,task)}}>Delete</button>
                  </div>
                </div>
              ))
            }
           </div>
        </div>
    </div>
  )
}

export default ToDoListPage