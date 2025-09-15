import React, { Suspense, useState } from "react";
import { useLoaderData } from "react-router";
import AllApp from "./AllApp";
import page404 from "../../assets/error-404.png";

const AllApps = () => {
  const appData = useLoaderData();
  const [search, setSearch] = useState("");
  const [loading, setloading] = useState(false);

  const filterApps = appData.filter((app) =>
    app.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setloading(true);
    setTimeout(() => {
      setloading(false);
    }, 400);
  };

  return (
    <div className="py-16">
      <h2 className="text-4xl text-center font-bold">Our All Applications</h2>
      <p className="text-gray-400 text-center mt-3">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>

      <div className="flex justify-between items-center px-12 mt-8">
        <p className="text-[22px] font-bold">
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
        <Suspense fallback={<p className="text-2xl text-gray-500">Loading....</p>}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8 px-12">
            {filterApps.map((app) => (
              <AllApp key={app.id} app={app}></AllApp>
            ))}
          </div>
        </Suspense>
      ) : (
        <div className="flex flex-col justify-between items-center mt-5">
          <img src={page404} alt="" />
          <p className="text-4xl font-semibold text-gray-500">
            Apps Not Found....
          </p>
        </div>
      )}
    </div>
  );
};

export default AllApps;
