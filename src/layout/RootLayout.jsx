import React from 'react'
import Navbar from '../components/ui/Navbar'
import { Outlet } from 'react-router-dom'

const RootLayout = () => {
  return (
    <div>
      <Navbar/>
      <div className='bg-neutral-100'>
        <Outlet/>
      </div>
    </div>
  )
}

export default RootLayout