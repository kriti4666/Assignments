import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Register from '../Pages/Signup'
import Login from '../Pages/Login'

const NavigationRoutes = () => {
  return (
    <Routes>
        <Route path='/' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>
    </Routes>
  )
}

export default NavigationRoutes