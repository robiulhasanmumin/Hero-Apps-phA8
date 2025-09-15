import React from 'react'
import NavBar from '../component/Navbar/NavBar'
import { Outlet } from 'react-router'
import Footer from '../component/Footer/Footer'

const Root = () => {
  return (
    <div className='max-w-7xl mx-auto'>
      <NavBar></NavBar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  )
}

export default Root