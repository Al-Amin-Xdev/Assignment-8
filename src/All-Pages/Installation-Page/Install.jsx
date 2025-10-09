import React, { useEffect, useState } from 'react';
import Installed from '../Installed-Apps/Installed';
import { GetItemFromLs } from '../../All-Components/Utility/Ls';
import { useLoaderData } from 'react-router';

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
        </div>
    );
};

export default Install;