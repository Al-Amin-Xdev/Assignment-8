import React from 'react';
import { NavLink } from 'react-router';



const Installed = ({sApp, handleRemove}) => {

    const {
    image,
    title,
    companyName,
    id,
    description,
    size,
    reviews,
    ratingAvg,
    downloads,
    ratings,
    } =sApp;


    return (
        <div className="main flex flex-col gap-5 my-3 justify-center">
      <div className="card bg-base-100 shadow-md border border-blue-900 md:flex md:flex-row p-4 max-w-3xl mx-auto rounded-xl my-4">
        {/* Image Section */}
        <figure className="md:w-1/3 flex justify-center">
          <img
            className="w-[250px] h-[250px] object-cover rounded-lg"
            src={image}
            alt={title}
          />
        </figure>

        {/* Content Section */}
        <div className="card-body md:w-2/3 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold mb-2 text-blue-900">{title}</h2>
            <p className="text-gray-600 mb-4">Description: {description}</p>
          </div>

          {/* Ratings & Downloads */}
          <div className="flex justify-between items-center text-sm mb-4">
            <span className="flex items-center gap-1">
              <img
                className="w-[20px] h-[20px]"
                src="/icon-downloads.png"
                alt="Downloads"
              />
              <p className="font-semibold">Totoal Downloads {downloads}M</p>
            </span>

            <span className="flex items-center gap-1">
              <img
                className="w-[20px] h-[20px]"
                src="/icon-ratings.png"
                alt="Ratings"
              />
              <p className="font-semibold">Average Ratings {ratingAvg}</p>
            </span>
          </div>

          {/* Install Button */}
          <div className="flex justify-between items-center">
            <button onClick={()=>handleRemove(id)} className="btn bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition">
              UnInstall
            </button>
            <NavLink to='/apps'><button className="btn bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition" >Go Back</button></NavLink>
          </div>
        </div>
      </div>
      </div>
    );
};

export default Installed;