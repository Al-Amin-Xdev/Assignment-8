import React, { useState } from "react";
import { Link, useLoaderData, useParams } from "react-router";
import { Bar, BarChart, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AddToLs } from "../../All-Components/Utility/Ls";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';

const Details = () => {

  const AllAppData = useLoaderData();
  const { Id } = useParams();
  const parsedId = JSON.parse(Id);

  const [isInstalled, setIsInstalled] = useState(false);

  const singleAppObject = AllAppData.filter(
    (singleObj) => singleObj.id === parsedId
  );
  const MainObj = singleAppObject[0];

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
  } = MainObj;

  const data = ratings;
  // console.log(data);


  const HandleLs = (id)=>{
    AddToLs(id);
     toast.success("App Installed Successfully!");
     setIsInstalled(true);
  }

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
            <p className="text-gray-600 mb-4">{description}</p>
          </div>

          {/* Ratings & Downloads */}
          <div className="flex justify-between items-center text-sm mb-4">
            <span className="flex items-center gap-1">
              <img
                className="w-[20px] h-[20px]"
                src="/icon-downloads.png"
                alt="Downloads"
              />
              <p className="font-bold">Downloads {downloads}</p>
            </span>

            <span className="flex items-center gap-1">
              <img
                className="w-[20px] h-[20px]"
                src="/icon-ratings.png"
                alt="Ratings"
              />
              <p className="font-bold">Ratings {ratingAvg}</p>
            </span>
            <span className="font-bold">Reviews {reviews}</span>
          </div>

          {/* Install Button */}
          <div className="flex justify-between items-center">
            <button onClick={()=>HandleLs(id)}  disabled={isInstalled} className={`btn bg-blue-900 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition border border-blue-700`}>
              {isInstalled ? 'Installed' : 'Install'}
            </button>

            <Link to="/apps">
              <button className="btn bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition">
                Go Back
              </button>{" "}
            </Link>
          </div>
        </div>
      </div>

      <div>
        <h1 className="text-2xl text-center font-bold">
          Rating Statistics of This App
        </h1>

        <div className="Chart w-full h-64 md:h-80 lg:h-96 mx-auto p-3">
            <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical">
                <XAxis type="number"></XAxis>
                <YAxis dataKey="name" type="category"></YAxis>
                <Tooltip></Tooltip>
                <Legend></Legend>
                <Bar dataKey="count" fill="#8884d8" />
            </BarChart>
            </ResponsiveContainer>
        </div>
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
    <h1 className="font-bold text-2xl">App Description</h1>
      <p className=" text-justify">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque suscipit, mauris at dapibus viverra, nisl sapien luctus nunc, et ultrices nunc sem in orci. Fusce sit amet est neque. Donec euismod, justo at hendrerit cursus, orci purus convallis tortor, a accumsan elit massa in nunc. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Nulla facilisi. Sed eget nibh id turpis tincidunt ultrices. Praesent porttitor, velit sed vulputate tincidunt, elit nisl gravida ligula, vel feugiat est elit vitae nisi.
      </p>
    </div>
  );
};

export default Details;
