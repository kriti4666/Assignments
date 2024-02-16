import React from 'react'
import Form from '../component/Form'
import Home from '../component/Home'
import { Route, Routes } from 'react-router-dom'
import PageNotFound from '../component/PageNotFound'

const NavigationRoute = () => {
  return (
    <Routes>
          <Route path='/' element={<Form />} />
          <Route path='/home' element={<Home />} />
          <Route path='*' element={<PageNotFound />} />
      </Routes>
    
  )
}

export default NavigationRoute