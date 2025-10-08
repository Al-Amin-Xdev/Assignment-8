import React from "react";

const Hero = () => {
  return (
    <div className="hero bg-base-200 min-h-screen my-0">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold">We Build
            <br></br><span className="text-violet-800" >Productive</span> Apps</h1>
          <p className="py-2">
            At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.
          </p>
          <div className="flex justify-evenly items-center">
            <button className="btn btn-primary"><a href="https://play.google.com/store/games?hl=en&pli=1">Google Play</a></button>
            <button className="btn btn-primary"><a href="https://www.apple.com/app-store/">Apps Store</a></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
