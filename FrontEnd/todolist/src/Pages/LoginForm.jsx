import axios from 'axios';
import React,{useEffect, useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';

const LoginForm = () => {
      const [user,setUser]=useState({name:"",password:""});
      const [isValidLogin,setIsValidLogin]=useState(null);
      const navigate=useNavigate();
      useEffect(()=>
      {
      if(isValidLogin && isValidLogin.status)
      {
        navigate('/toDoList',{state:{user,list:isValidLogin.result}})
      }
      },[isValidLogin])
      
        const handleUserDetail=(e)=>
        {
            
            const name=e.target.name;
            const val=e.target.value;
            setUser(prev=>{return {...prev,[name]:val}});
            
            
        }
       const handleLoginDetails=(e)=>
       {
        e.preventDefault();
         axios.get(`${import.meta.env.VITE_API_URL}/login`,{params:{name:user.name,password:user.password}}).
         then(res=>setIsValidLogin(res.data))
       }
  return (
   <div className='flex flex-col  items-center h-screen bg-gray-200'>
      <div className='bg-white px-28 pt-20 pb-36 rounded-2xl mt-28'>
          <div className='mb-11 text-4xl font-bold text-green-700 tracking-wider text-center ' >
            LOGIN FORM
        </div>
        <div className='w-96'>
            <form className='flex flex-col space-y-6' onSubmit={handleLoginDetails}>
               <input type="text" className='border px-5 py-2.5  rounded focus:outline-0'placeholder='Enter Name' onChange={handleUserDetail} name="name"/>
               <input type="text" className='border px-5 py-2.5 rounded focus:outline-0' placeholder='Enter Password' onChange={handleUserDetail} name="password"/>
              
               <button className='px-10 py-4 bg-green-700 rounded-2xl text-white text-lg hover:cursor-pointer hover:bg-green-900' >Submit</button>
            </form>
        </div>
        <div className={isValidLogin && isValidLogin.status?'mt-6 text-center text-lg w-96':'mt-6 text-center text-lg w-96 text-red-700'}>
          {isValidLogin && ( isValidLogin.status?"Successfully Logined":isValidLogin.result)}
        </div>
      
      </div>
    </div>
  )
}

export default LoginForm