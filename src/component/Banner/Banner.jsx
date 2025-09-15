import React from 'react'
import playstore from "../../assets/playStore.png"
import apptore from "../../assets/appatore.png"
import hero from "../../assets/hero.png"

const Banner = () => {
  return (
    <div className='pt-14'>
      <h1 className='md:text-[72px] text-4xl text-center font-bold md:leading-20'>We Build <br /><span className='font-bold bg-gradient-to-br from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Productive</span> Apps</h1>
      <p className='text-center text-[#627382] my-5'>At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br /> Our goal is to turn your ideas into digital experiences that truly make an impact.</p>

      <div className='flex items-center gap-5 justify-center mb-5'>
        <a href="https://play.google.com/store/games?hl=en" target='blank'><button className='border-2 border-gray-300 px-5 py-2 rounded-lg flex items-center gap-2 font-bold text-[18px] cursor-pointer'> <img src={playstore} /> Google Play</button></a>
        <a href="https://www.apple.com/app-store/" target='blank'><button className='border-2 border-gray-300 px-5 py-2 rounded-lg flex items-center gap-2 font-bold text-[18px] cursor-pointer'> <img src={apptore}/> App Store</button></a>
      </div>

      {/* hero img */}
      <div className='flex justify-center mt-10'>
        <img src={hero} alt="" />
      </div>

      {/* trust */}
      <div className='bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white py-12 md:px-48'>
        <h2 className='md:text-[48px] text-2xl text-center font-bold mt-0'>Trusted by Millions, Built for You</h2>
        <div className='flex md:flex-row flex-col justify-between items-center mt-6'>
                  <div className='text-center'>
          <p className='text-[18px]'>Total Downloads</p>
          <p className='text-[52px] font-bold'>29.6M</p>
          <p className='text-[18px]'>21% more than last month</p>
        </div>
        <div className='text-center'>
          <p className='text-[18px]'>Total Reviews</p>
          <p className='text-[52px] font-bold'>906K</p>
          <p className='text-[18px]'>46% more than last month</p>
        </div>
        <div className='text-center'>
          <p className='text-[18px]'>Active Apps</p>
          <p className='text-[52px] font-bold'>132+</p>
          <p className='text-[18px]'>31 more will Launch</p>
        </div>

        </div>
      </div>


      
    </div>
  )
}

export default Banner