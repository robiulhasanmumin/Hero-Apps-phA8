import React, { Suspense, useEffect, useState } from "react";
import { Link, useLoaderData, useNavigate } from "react-router";
import AllApp from "./AllApp";
import page404 from "../../assets/App-Error.png";

const AllApps = () => {
  const appData = useLoaderData();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [loading, setloading] = useState(false);
  const [allLoading, setAllLoading] = useState(true);

  const filterApps = appData.filter((app) =>
    app.title.toLowerCase().includes(search.toLowerCase())
  );

useEffect(()=>{
   const timer=setTimeout(()=>{
    setAllLoading(false)
   },[500])
   return ()=>clearTimeout(timer)

},[appData])

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setloading(true);
    setTimeout(() => {
      setloading(false);
    }, 400);
  };

  return (
    <div>
      {
        allLoading ?
        <div className='h-[400px] flex justify-center items-center'>
                  <p className='text-4xl text-gray-500'>Loading...</p>
        </div>
        :
            <div className="py-16">
      <h2 className="text-4xl text-center font-bold">Our All Applications</h2>
      <p className="text-gray-400 text-center mt-3">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>

      <div className="flex md:flex-row flex-col justify-between items-center px-12 mt-8">
        <p className="text-[22px] font-bold mb-5 md:mb-0">
          ({filterApps.length}) Apps Found
        </p>
        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            type="search"
            required
            placeholder="Search"
            value={search}
            onChange={handleSearch}
          />
        </label>
      </div>

      {loading ? (
        <div className="flex justify-center items-center">
          <p className="text-3xl text-gray-500">Loading...</p>
        </div>
      ) : filterApps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8 px-12">
            {filterApps.map((app) => (
              <AllApp key={app.id} app={app}></AllApp>
            ))}
          </div>
      ) : (
        <div className="flex flex-col justify-between items-center mt-5">
          <img src={page404} alt="" />
          <p className="text-4xl font-semibold mt-5" >
            OPPS!! APP NOT FOUND
          </p>
          <p className="text-gray-500">The App you are requesting is not found on our system.  please try another apps</p>
        <div className="flex justify-center mt-8">
        <Link
          to="/apps"
          onClick={()=>navigate(0)}
          className="btn bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white">
          <button >Go Back</button>
        </Link>
      </div>
        </div>
      )}
    </div>

      }
    </div>
  );
};

export default AllApps;
