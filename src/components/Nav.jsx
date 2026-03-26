import React from "react";
import { Link, NavLink } from "react-router-dom";

const Nav = () => {
  return (
    <div className="flex  gap-5 align-items-center justify-center p-5 ">
      <NavLink style={(e)=>console.log(e)} className={(e)=>e.isActive?"text-red-400":""} to="/">Home</NavLink>
      <NavLink className={(e)=>e.isActive?"text-red-400":""} to="/product">Product</NavLink>
      <NavLink className={(e)=>e.isActive?"text-red-400":""} to="/service">Service</NavLink>
      <NavLink className={(e)=>e.isActive?"text-red-400":""} to="/about">About</NavLink>

      {/* 
      <Link to="/about">About</Link> */}
    </div>
  );
};

export default Nav;
