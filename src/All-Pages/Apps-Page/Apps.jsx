import React, { Suspense, useState } from 'react';
import { useLoaderData } from 'react-router';
import Card2 from '../../All-Components/Card-2/Card2';
import NotFound from '../../All-Components/NotFount-Page/NotFound';


const Apps = () => {

    const AllApps = useLoaderData();
    const [searchText, setSearchText] = useState('');
    const filteredApps = AllApps.filter(apps => apps.title.toLowerCase().includes(searchText.toLowerCase()));

    const handleOnchange =(event)=>{
        setSearchText(event.target.value);
    };
    console.log(searchText);


    return (
        <div>
            <h1 className='text-center text-3xl font-bold my-3'>Our All Applications</h1>
            <div className='flex justify-between m-3'>
                <h1 className='text-xl font-bold'>Total Apps:({filteredApps.length})</h1>
                <div>
                    <input onChange={handleOnchange} className='border-2 border-black rounded-md p-2' placeholder='Search Here' type="search" name="" id="" />
                </div>
            </div>
            
            <div className='grid grid-cols-1 md:grid-cols-4 gap-3 mb-3 justify-items-center items-center min-h-[50vh]'>
                <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>

                     {filteredApps.length > 0 ? (
                        filteredApps.map(apps => <Card2 key={apps.id} apps={apps} />)
                        ) : (
                        <NotFound></NotFound>
                    )}

                </Suspense>
            </div>

        </div>
    );
};

export default Apps;