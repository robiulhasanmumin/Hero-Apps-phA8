import React from 'react'
import { FaStar } from 'react-icons/fa'
import { IoMdDownload } from 'react-icons/io'
import Swal from 'sweetalert2';

const InstallationList = ({app,handleUnistallApps}) => {
  const {id,size,image,title,ratingAvg,downloads} = app;

  return (
    <div className='flex flex-col md:flex-row gap-3 md:gap-0 justify-between items-center mt-3 bg-white p-3 rounded-md'>
      <div className='flex gap-5 items-center'>
        <img src={image} className='w-[60px] rounded-lg' alt="" />
        <div>
          <p>{title}</p>
          <div className='flex gap-5 items-center'>
            <p className='text-green-500 flex items-center font-semibold gap-1'><IoMdDownload /> {downloads}M</p>
            <p className='text-amber-600 flex items-center font-semibold gap-1'><FaStar /> {ratingAvg}</p>
            <p className='font-semibold text-gray-500'>{size} MB</p>
          </div>
        </div>
      </div>
      <div>
        <button className='bg-[#00D390] text-white px-5 py-2 rounded-md font-semibold' onClick={()=>handleUnistallApps(id)}>Uninstall</button>
      </div>
    </div>
  )
}

export default InstallationList