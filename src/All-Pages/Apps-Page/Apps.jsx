import React, { Suspense } from 'react';
import { useLoaderData } from 'react-router';
import Card2 from '../../All-Components/Card-2/Card2';

const Apps = () => {

    const AllApps = useLoaderData();

    return (
        <div>
            <h1 className='text-center text-3xl font-bold my-3'>Our All Applications</h1>
            <div className='flex justify-between m-3'>
                <h1 className='text-xl font-bold'>Total Apps:({AllApps.length})</h1>
                <div>
                    <input className='border-2 border-black rounded-md p-2' placeholder='Search Here' type="search" name="" id="" />
                </div>
            </div>
            
            <div className='grid grid-col md:grid-cols-4 gap-3 mb-3' >
                <Suspense>
                    {
                        AllApps.map(apps=> <Card2 key={apps.id} apps={apps}></Card2>)
                    }
                </Suspense>
            </div>

        </div>
    );
};

export default Apps;