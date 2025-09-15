import React from 'react'
import download from "../../assets/icon-downloads.png"
import rating from "../../assets/icon-ratings.png"
import { Link } from 'react-router';


const AllApp = ({app}) => {
    const {id,image,title,ratingAvg,downloads} = app;
  return (
    <Link to={`/appDetails/${id}`}>
        <div className='bg-white rounded-lg p-4 shadow-sm'>
      <img src={image} className='w-full rounded-lg' alt="" />
      <p className='text-[20px] font-semibold mt-2'>{title}</p>
      <div className='flex justify-between items-center mt-2'>
        <p className='flex items-center text-green-600 text-sm bg-gray-100 p-1 rounded-lg'><img className='w-[16px] mr-1.5 ' src={download} alt="" /> {downloads}M</p>
        <p className='flex items-center text-amber-600 text-sm bg-amber-100 p-1 rounded-lg'><img className='w-[16px] mr-1.5 ' src={rating} alt="" /> {ratingAvg}</p>
      </div>
    </div>

    </Link>
  )
}

export default AllApp