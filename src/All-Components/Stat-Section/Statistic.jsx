import React from "react";

const Statistic = () => {
  return (
    <div className="bg-purple-600">

       <h1 className="text-3xl font-bold text-center text-white pt-4">Trusted by Millions, Built for You</h1>

       <div className="flex flex-col md:flex-row md:w-full mx-auto md:justify-evenly mt-3 p-2 gap-3" >

            <div className=" p-2">
                <h1 className="text-white text-center">Total Downloads</h1>
                <h1 className="text-3xl font-bold text-white text-center">29.6M</h1>
                <h1 className="text-white text-center" >21% more than last month</h1>
            </div>
            <div className="p-2">
                <h1 className="text-white text-center">Total Downloads</h1>
                <h1 className="text-3xl font-bold text-white text-center" >906k</h1>
                <h1 className="text-white text-center">21% more than last month</h1>
            </div>
             <div className=" p-2">
                <h1 className="text-white text-center" >Total Downloads</h1>
                <h1 className="text-3xl font-bold text-white text-center" >132+</h1>
                <h1 className="text-white text-center">21% more than last month</h1>
            </div>
       </div>
    </div>
  );
};

export default Statistic;
