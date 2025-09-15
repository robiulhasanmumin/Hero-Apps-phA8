import React from 'react'
import error from "../../assets/App-Error.png"
import { Link } from 'react-router'

const ErrorPage = () => {
  return (
    <div className='flex flex-col justify-center items-center h-screen'>
      <img src={error} alt="" />
      <Link to="/"><button className='btn bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white mt-5'>Go Back</button></Link>
    </div>
  )
}

export default ErrorPage