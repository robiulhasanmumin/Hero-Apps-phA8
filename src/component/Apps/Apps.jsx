import React from "react";
import App from "./App";
import { Link } from "react-router";

const Apps = ({ appsData }) => {
  return (
    <div className="py-16">
      <h2 className="text-4xl text-center font-bold">Trending Apps</h2>
      <p className="text-gray-400 text-center mt-3">
        Explore All Trending Apps on the Market developed by us
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8 px-12">
        {appsData.slice(0, 8).map((app) => (
          <App key={app.id} app={app}></App>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <Link
          to="/apps"
          className="btn bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white">
          <button>Show All Apps</button>
        </Link>
      </div>
    </div>
  );
};

export default Apps;
