import React from 'react'
import NavBar from '../component/Navbar/NavBar'
import { Outlet } from 'react-router'
import Footer from '../component/Footer/Footer'
import ScrollTop from '../component/ScrolTop/ScrollTop'
import { ToastContainer} from 'react-toastify';


const Root = () => {
  return (
    <div className='max-w-7xl mx-auto'>
      <NavBar></NavBar>
      <div className='bg-gray-100'>
        <ScrollTop></ScrollTop>
            <ToastContainer />
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  )
}

export default Root