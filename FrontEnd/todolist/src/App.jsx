import React from 'react'
import Home from './Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import RegisterForm from './Pages/RegisterForm'
import LoginForm from './Pages/LoginForm'
import ToDoListPage from './Pages/ToDoListPage'

const App = () => {
  return (
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path="/RegisterForm" element={<RegisterForm/>}/>
    <Route path='/LoginForm' element={<LoginForm/>}/>
    <Route path='/toDoList' element={<ToDoListPage/>}/>
   </Routes>
   </BrowserRouter>
  )
}

export default App