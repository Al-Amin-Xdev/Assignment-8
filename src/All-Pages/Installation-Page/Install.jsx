import React, { useEffect, useState } from 'react';
import Installed from '../Installed-Apps/Installed';
import { GetItemFromLs } from '../../All-Components/Utility/Ls';
import { useLoaderData } from 'react-router';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';

const Install = () => {

    const AllOriginalData = useLoaderData();

    const [getLs, setGetLs] = useState([]);

    
    useEffect(() => {
        const ids = GetItemFromLs();
        setGetLs(ids);
    }, []);

   
    const handleRemove = (id) => {
        const updatedIds = getLs.filter(item => item !== id); 
        setGetLs(updatedIds); 
        localStorage.setItem("AppCart", JSON.stringify(updatedIds));
        toast.success("App UnInstalled Successfully!");
    };

    const matchedObjects = AllOriginalData.filter(app => getLs.includes(app.id));


    return (
        <div>
            <h1 className='text-3xl font-bold text-center m-3'>You Installed Apps are Listed Hereunder</h1>
            <div>
                {
                    matchedObjects.map(sApp=> <Installed key={sApp.id} sApp={sApp} handleRemove={handleRemove} ></Installed>)
                }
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