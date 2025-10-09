import React from "react";
import { NavLink } from "react-router";

const NavBar = () => {

  const links = <>

    <NavLink to={'/'} className={({ isActive }) =>
          isActive
            ? "text-white rounded-md bg-blue-600 font-bold" 
            : "text-gray-700 hover:text-blue-500" 
        } ><li className="m-2 text-sm font-bold">Home</li></NavLink>

    <NavLink to={'/apps'} className={({ isActive }) =>
          isActive
            ? "text-white rounded-md bg-blue-600 font-bold"
            : "text-gray-700 hover:text-blue-500" 
        } ><li className="m-2 text-sm font-bold" >Apps</li></NavLink>
      <NavLink to={'/installation'} className={({ isActive }) =>
          isActive
            ? "text-white rounded-md bg-blue-600 font-bold" 
            : "text-gray-700 hover:text-blue-500" 
        } ><li className="m-2 text-sm font-bold" >Installation</li></NavLink>
    
    </>

 
  return (
    <div className="navbar bg-base-100 shadow-sm border border-e-blue-950">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {
              links
            }
          </ul>
        </div>
        <NavLink to='/'><button className="btn btn-ghost text-xl"><img className="w-[40px] h-[40px]" src="/logo.png" alt="" />Hero.IO</button></NavLink>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
         {
          links
         }
        </ul>
      </div>
      <div className="navbar-end">
        <a className="btn bg-purple-600 text-white rounded-md" href="https://github.com/Al-Amin-Xdev">Contribution</a>
      </div>
    </div>
  );
};

export default NavBar;
