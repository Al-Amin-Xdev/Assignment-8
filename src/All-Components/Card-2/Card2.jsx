import React from "react";
import { useNavigate } from "react-router";

const Card2 = ({apps}) => {
  const navigate = useNavigate();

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
      ratings
  } = apps;


  const handleAppClick = (AppId)=>{
    console.log("Clicked on card", AppId );
    // AddToLs(AppId);
    navigate(`/Details/${AppId}`);


  };

  return (
    <div onClick={()=> handleAppClick(id)} className="card bg-base-100 shadow-sm p-2 w-full mx-auto border border-blue-950 ">
      <figure>
        <img
          src={image}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          {title}: {description}
        </h2>

        {/* <div className="card-actions justify-end">
          <button className="btn btn-primary">Buy Now</button>
        </div> */}
      </div>
      <div className="flex justify-between w-full mx-auto px-2">
        <span className="flex gap-1">
          <img className="w-[20px] h-[20px]" src="/icon-downloads.png" alt="" />
          <p className="font-bold">{downloads}</p>
        </span>
        <span className="flex gap-1">
          <img className="w-[20px] h-[20px]" src="/icon-ratings.png" alt="" />
          <p className="font-bold">{ratingAvg}</p>{" "}
        </span>
      </div>
    </div>
  );
};

export default Card2;
