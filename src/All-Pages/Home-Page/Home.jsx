import React, { Suspense } from 'react';
import Hero from '../../All-Components/Hero-Section/Hero';
import Image from '../../All-Components/Image-Section/Image';
import Statistic from '../../All-Components/Stat-Section/Statistic';
import { NavLink, useLoaderData } from 'react-router';
import Card from '../../All-Components/Card-Section/Card';

const Home = () => {

    const AllData = useLoaderData();
    
    const Data = AllData.slice(0, 8);
   

    return (
        <div>
            <Hero></Hero>
            <Image></Image>
            <Statistic></Statistic>
            <h1 className='text-center font-bold text-3xl my-3'>Trending Apps</h1>
            <div className='grid grid-col md:grid-cols-4 gap-3 mb-3'>
                 <Suspense fallback={<span className="loading loading-bars loading-xl"></span>
}>
                    {
                        Data.map(app=> <Card key={app.id} app={app} ></Card>)
                    }
                </Suspense>
            </div>
            <center><NavLink to='/apps'><button className="btn bg-purple-600 text-white rounded-md my-3">Show All</button></NavLink></center>
           
        </div>
    );
};

export default Home;