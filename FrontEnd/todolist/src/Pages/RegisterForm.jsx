import React, { useState } from 'react'
import axios from 'axios';
import {Link} from 'react-router-dom'
const RegisterForm = () => {
    const [user,setUser]=useState({name:"",password:"",repassword:""});
    const [responseData,setResponseData]=useState(null);
    const handleUserDetail=(e)=>
    {
       
        const name=e.target.name;
        const val=e.target.value;
        setUser(prev=>{return {...prev,[name]:val}});
       
        
    }
    const handleRegisterForm=(e)=>
    {
      e.preventDefault();
      axios.post(`${import.meta.env.VITE_API_URL}/register`,user).
      then(res=>{console.log(res.data);setResponseData(res.data)}).
      catch(err=>console.log(err)
      )
    }
  return (
    <div className='flex flex-col  items-center h-screen bg-gray-200'>
      <div className='bg-white px-28 pt-20 pb-36 rounded-2xl mt-28'>
          <div className='mb-11 text-4xl font-bold text-green-700 tracking-wider text-center ' >
            REGISTER FORM
        </div>
        <div className='w-96'>
            <form className='flex flex-col space-y-6' onSubmit={handleRegisterForm}>
               <input type="text" className='border px-5 py-2.5  rounded focus:outline-0'placeholder='Enter Name' onChange={handleUserDetail} name="name"/>
               <input type="text" className='border px-5 py-2.5 rounded focus:outline-0' placeholder='Enter Password' onChange={handleUserDetail} name="password"/>
               <input type="text" className='border px-5 py-2.5 rounded focus:outline-0' placeholder='Re-Enter Password' onChange={handleUserDetail} name="repassword"/>
               <button className='px-10 py-4 bg-green-600 rounded-2xl text-white text-lg hover:cursor-pointer hover:bg-green-900' >Submit</button>
            </form>
        </div>
        <div>
          {responseData && <p className={responseData.status?"text-green-800 text-center mt-5":"text-red-700 text-center mt-5"}>{responseData.content}</p>}
          {responseData && responseData.status && (<div className='text-center mt-5 '>
            <Link className='underline text-blue-700 ml-3 text-xl hover:text-blue-400 text-center ' to="/LoginForm">Login</Link>
          </div> )}
        </div>
      </div>
    </div>
  )
}

export default RegisterForm