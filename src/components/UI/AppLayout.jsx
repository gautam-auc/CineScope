import React, { useState } from 'react'
import { Navbar } from './Navbar'
import Home from '../pages/Home'
import { Footer } from './Footer'
import { Outlet, useLocation } from 'react-router'


export const AppLayout = () => {
  const location = useLocation()
  const showIndex = '/'

  return (
    <div className='app-layout'>
      <Navbar />
      {showIndex.includes(location.pathname) ? <Home /> : <Outlet />}
      <Footer />

    </div>
  )
}
