import React from 'react'

const Installation = () => {
  return (
    <div className="py-16">
      <h2 className="text-4xl text-center font-bold">Your Installed Apps</h2>
      <p className="text-gray-400 text-center mt-3">
        Explore All Trending Apps on the Market developed by us
      </p>

      <div className="flex md:flex-row flex-col justify-between items-center px-12 mt-8">
        <p className="text-[22px] font-bold mb-5 md:mb-0">
          1 Apps Found
        </p>

        <details className="dropdown">
  <summary className="btn m-1">Sort By : </summary>
  <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a>Downloads</a></li>
    <li><a>Ratings</a></li>
    <li><a>Size</a></li>
  </ul>
</details>

      </div>

    </div>
  )
}

export default Installation