import React from 'react'
import {Link} from 'react-router-dom'
const Home = () => {
  return (
    <div className='flex justify-center relative h-screen bg-gray-200'>
     <div className='absolute top-1/5 bg-white px-28 py-32 rounded-xl shadow-2xl'>
       <div className='text-5xl font-extrabold text-purple-700  '>ToDo List App</div>
      <div className='mt-8'>
        <p className='text-lg'>If you have Account <Link className='underline text-blue-700 ml-3 text-xl hover:text-blue-900' to="/LoginForm">Login</Link> | <Link className='underline text-blue-700 ml-1 text-xl' to="/RegisterForm">Register</Link> </p>
      </div>
      <div className='mt-3.5 text-lg'>
        Designed by <span className='font-bold text-green-800 underline'>Dhanush R</span>
      </div>
     </div>
    </div>
  )
}

export default Home