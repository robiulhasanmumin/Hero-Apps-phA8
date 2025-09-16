import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router'
import { getData, removeData } from '../../utilities/addToDB'
import InstallationList from './InstallationList'
import Swal from 'sweetalert2'

const Installation = () => {
  const data = useLoaderData()
  const [applist, setApplist] = useState([]);
  const [sort, setSort] = useState('')
  const [loading, setloading] = useState(true)

  useEffect(()=>{
    const timer = setTimeout(()=>{

           const storeApps = getData()
     const convertStoreApps = storeApps.map(id=>parseInt(id))
     const myAppList = data.filter(app=>convertStoreApps.includes(app.id))
     setApplist(myAppList);
    setloading(false)
         
    },[500])

    return ()=>clearTimeout(timer)

  },[data])



  const handleUnistallApps =(id)=>{
    Swal.fire({
      title: "Are you sure?",
      text: "You want to Uninstall this app?",
      icon: "warning",
      showCancelButton:true,
      cancelButtonColor:"red",
      confirmButtonColor:"#00D390",
      confirmButtonText: "Uninstall"
}).then((result)=>{
  if(result.isConfirmed){
    removeData(id) //locale
    setApplist(prev=>prev.filter(app=>app.id !== parseInt(id)))
    Swal.fire({
      title:"Uninstalled!",
      text: "The app has been removed", 
      icon:"success"})
  }
})
  }


  const handleSort=(type)=>{
    setSort(type)
    if(type==="Downloads"){
      const sortByDownload = [...applist].sort((a,b)=>b.downloads - a.downloads);
      setApplist(sortByDownload)
    }
    if(type==="Ratings"){
      const sortByRatings = [...applist].sort((a,b)=>b.ratingAvg - a.ratingAvg)
      setApplist(sortByRatings);
    }
    if(type==="Size"){
      const sortBySize = [...applist].sort((a,b)=>b.size - a.size)
      setApplist(sortBySize);
    }

  }

  return (
    <div>
      {
        loading ? 
        <div className='h-[400px] flex justify-center items-center'>
                  <p className='text-4xl text-gray-500'>Loading...</p>
        </div>
        : 
                    <div className="py-16 px-12">
      <h2 className="text-4xl text-center font-bold">Your Installed Apps</h2>
      <p className="text-gray-400 text-center mt-3">
        Explore All Trending Apps on the Market developed by us
      </p>

      <div className="flex md:flex-row flex-col justify-between items-center mt-8">
        <p className="text-[22px] font-bold mb-5 md:mb-0">
          {applist.length} Apps Found
        </p>

  <details className="dropdown">
  <summary className="btn m-1">Sort By : <span className='font-bold bg-gradient-to-br from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>{sort? sort :''}</span> </summary>
  <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a onClick={()=>handleSort("Downloads")}>Downloads</a></li>
    <li><a onClick={()=>handleSort("Ratings")}>Ratings</a></li>
    <li><a onClick={()=>handleSort("Size")}>Size</a></li>
  </ul>
</details>

      </div>


{
  applist.length > 0 ?
        <div className='mt-5'>
        {
          applist.map(app=><InstallationList key={app.id} app={app} handleUnistallApps={handleUnistallApps}></InstallationList>)
        }
      </div>
  :
  <p className='text-4xl text-center text-gray-500'>Apps Not Found...</p>
}
    </div> 
      }
    </div>
  )
}

export default Installation