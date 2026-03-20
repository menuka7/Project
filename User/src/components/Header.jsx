import React from "react";
import { NavLink, useNavigate } from "react-router-dom";


function Header() {
  return (
    <div className="flex justify-between px-20 bg-gradient-to-r from-blue-900 to-cyan-600 p-8 text-white text-2xl font-serif fixed top-0 left-0 w-full z-50 ">
      <div className="space-x-10">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/reviews">Reviews</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
      <div className="group  relative ">
        <img
          className="w-10 rounded-full h-10 "
          src="https://cdn-icons-png.flaticon.com/512/219/219983.png"
          alt=""
        />

        <div className="hidden group-hover:flex absolute right-1  flex-col bg-cyan-900 p-4 gap-y-3 z-50">
          <NavLink className="hover:underline" to="/login">
            Login
          </NavLink>
          <NavLink className="hover:underline" to="/register">
            Register
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default Header;
