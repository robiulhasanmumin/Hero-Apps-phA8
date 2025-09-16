import { toast } from "react-toastify";

const getData=()=>{
  const storeApps = localStorage.getItem("appsList")
  if(storeApps){
    const storeAppsData = JSON.parse(storeApps)
    return storeAppsData;
  } else {
    return [];
  }

}

const addData=(id)=>{
  const storeData = getData()
  const appId = parseInt(id)
  if(storeData.includes(appId)){
     toast.warn("Already Installed!")

  } else{
    storeData.push(appId)
    const data = JSON.stringify(storeData);
    localStorage.setItem("appsList", data)
  }

}


const removeData = (id)=>{
  const storeData = getData()
  const removeItem = storeData.filter(getId=>Number(getId)!==Number(id))
  localStorage.setItem("appsList", JSON.stringify(removeItem))
}

export {getData, addData, removeData}