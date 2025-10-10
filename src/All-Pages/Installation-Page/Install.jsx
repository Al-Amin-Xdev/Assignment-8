import React, { Suspense, useEffect, useState } from "react";
import Installed from "../Installed-Apps/Installed";
import { GetItemFromLs } from "../../All-Components/Utility/Ls";
import { useLoaderData } from "react-router";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";

const Install = () => {
  const AllOriginalData = useLoaderData();

  const [sortOrder, setSortOrder] = useState("");

  const [filteredApps, setFilteredApps] = useState([]);

  const [getLs, setGetLs] = useState([]);

  useEffect(() => {
    const ids = GetItemFromLs();
    setGetLs(ids);
  }, []);

  const handleRemove = (id) => {
    const updatedIds = getLs.filter((item) => item !== id);
    setGetLs(updatedIds);
    localStorage.setItem("AppCart", JSON.stringify(updatedIds));
    toast.success("App UnInstalled Successfully!");
  };

  const matchedObjects = AllOriginalData.filter((app) =>
    getLs.includes(app.id)
  );

const HandleSort =(event)=>{

    setSortOrder(event.target.value);
}
console.log(sortOrder);

const sortedApps = [...matchedObjects].sort((a,b)=>{
    if (sortOrder === "high-low") return b.downloads - a.downloads;
    if (sortOrder === "low-high") return a.downloads - b.downloads;
    return 0;
});


console.log(sortedApps);


  return (
    <div>
      <h1 className="text-3xl font-bold text-center m-3">
        You Installed Apps are Listed Hereunder
      </h1>
      
      <button 
        className="btn bg-blue-600 text-white font-bold"
        popoverTarget="popover-1"
        style={{ anchorName: "--anchor-1" }}
      >
        Sort By Downloads 
      </button>

      <ul
        className="dropdown menu w-30 rounded-box shadow-sm"
        popover="auto"
        id="popover-1"
        style={{ positionAnchor: "--anchor-1" } /* as React.CSSProperties */}
      >
        <li onClick={()=>setSortOrder("high-low")} className="mb-2">
          <a className=" bg-blue-700 text-white font-bold">High-Low</a>
        </li>
        <li onClick={()=>setSortOrder("low-high")} >
          <a  className=" bg-blue-700 text-white font-bold" >Low-High</a>
        </li>
      </ul>
      <div>
        <Suspense
          fallback={<span className="loading loading-bars loading-xl"></span>}
        >
          {sortedApps.map((sApp) => (
            <Installed
              key={sApp.id}
              sApp={sApp}
              handleRemove={handleRemove}
            ></Installed>
          ))}
        </Suspense>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
};

export default Install;
