import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import download from "../../assets/icon-downloads.png";
import rating from "../../assets/icon-ratings.png";
import review from "../../assets/icon-review.png";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import Swal from "sweetalert2";
import { addData, getData } from "../../utilities/addToDB";

const AppDetails = () => {
  const [install, setInstall] = useState(false)
  const [loading, setloading] = useState(true)
  const appData = useLoaderData();
  const { id } = useParams();
  const appId = parseInt(id);
  const singleApp = appData.find((app) => app.id === appId);
  const {
    description,
    image,
    title,
    ratings,
    size,
    downloads,
    ratingAvg,
    reviews,
    companyName,
  } = singleApp;


  useEffect(()=>{
    const timer = setTimeout(()=>{

          const installedApp = getData()
    if(installedApp.includes(appId)){
      setInstall(true)
    }

    setloading(false)

    },[500])
    return ()=> clearTimeout(timer)
  },[appId])


  const handleInstall = (id)=>{
    addData(parseInt(id))
    setInstall(true)
     Swal.fire({
      title: "Installed!",
      icon: "success"
     });
  }

  return (
    <div>
      {
        loading ?
        <div className='h-[400px] flex justify-center items-center'>
                  <p className='text-4xl text-gray-500 '>Loading...</p>
        </div>
        :
            <div className="md:px-16 px-6 py-10">
      <div className="flex md:flex-row flex-col md:gap-14 gap-5 items-center ">
        <img src={image} className="rounded-lg" alt="" />
        <div>
          <p className="text-3xl mb-2 font-bold">{title}</p>
          <p className="text-[18px]">
            Developed by :{" "}
            <span className="font-bold bg-gradient-to-br from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              {companyName}
            </span>
          </p>
          <hr className="border-t-2 border-gray-400 my-5" />

          <div className="flex gap-16 mt-4">
            <div>
              <img src={download} alt="" />
              <p className="text-gray-600 mt-1">Downloads</p>
              <p className="md:text-3xl text-xl font-bold">{downloads}M</p>
            </div>
            <div>
              <img src={rating} alt="" />
              <p className="text-gray-600 mt-1">Average Ratings</p>
              <p className="md:text-3xl text-xl font-bold">{ratingAvg}</p>
            </div>
            <div>
              <img src={review} alt="" />
              <p className="text-gray-600 mt-1">Total Reviews</p>
              <p className="md:text-3xl text-xl font-bold">{reviews}K</p>
            </div>
          </div>

          <button onClick={()=>handleInstall(appId)} disabled={install} className={` text-white px-5 py-2 rounded-md mt-5 font-semibold ${install ? "bg-gray-500 cursor-not-allowed" : "bg-[#00D390]"} `}>

            {
              install ? "Installed" : `Install Now (${size} MB)`

            }
          </button>
        </div>
      </div>

      {/* chart */}
      <hr className="border-t-2 border-gray-400 mt-6" />

      <h2 className="text-2xl font-bold my-5">Ratings</h2>

      <div className="w-full md:w-[70%] h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={ratings}>
            <CartesianGrid strokeDasharray='3 3'></CartesianGrid>
            <XAxis dataKey="name" stroke="#8884d8" />
            <YAxis />
            <Tooltip />
            <Legend/>
            <Bar dataKey="count" fill="#FF8811" barSize={window.innerWidth < 768 ? 25 : 50} radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <hr className="border-t-2 border-gray-400 mt-5" />


   {/* des */}
      <h2 className="text-2xl font-bold mt-5 mb-2.5">Description</h2>
      <p className="text-[18px] text-gray-600">{description}</p>
    </div>

      }
    </div>
  );
};

export default AppDetails;
