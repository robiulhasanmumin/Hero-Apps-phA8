import React from "react";
import logo from "../../assets/logo.png";
import { FaGithub } from "react-icons/fa";
import "./nav.css";
import { Link, NavLink } from "react-router";

const NavBar = () => {
  const link = (
    <>
      <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
        <li className="mx-3">Home</li>
      </NavLink>
      <NavLink
        to="/apps"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        <li className="mx-3">Apps</li>
      </NavLink>
      <NavLink
        to="/installation"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        <li className="mx-3"> Installation</li>
      </NavLink>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm md:px-10">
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
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow font-semibold"
          >
            {link}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl font-bold bg-gradient-to-br from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
          <img className="w-[40px] h-[40px]" src={logo} alt="" />
          HERO.IO
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-semibold">{link}</ul>
      </div>
      <div className="navbar-end ">
        <a
          className="btn bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white"
          href="https://github.com/robiulhasanmumin/Hero-Apps-phA8"
          target="blank"
        >
          <FaGithub /> Contribute
        </a>
      </div>
    </div>
  );
};

export default NavBar;
