import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <div className=" flex justify-evenly p-4 bg-gradient-to-t from-gray-700 to-black">
        <div className=" w-[13vw] font-bold text-3xl capitalize p-2 text-white">
          basit iqbal
        </div>
        <nav className=" w-[60vw]">
          <ul className="text-white capitalize text-xl flex justify-evenly font-bold p-3 ">
            <Link
              to="/"
              className="hover:text-gray-200 hover:scale-103 transition duration-300"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="hover:text-gray-200 hover:scale-103 transition duration-300"
            >
              About
            </Link>
            <Link
              to="/skills"
              className="hover:text-gray-200 hover:scale-103 transition duration-300"
            >
              Skills
            </Link>
            <Link
              to="/projects"
              className="hover:text-gray-200 hover:scale-103 transition duration-300"
            >
              Projects
            </Link>
            <Link
              to="/experience"
              className="hover:text-gray-200 hover:scale-103 transition duration-300"
            >
              Experience
            </Link>
            <Link
              to="/contact"
              className="hover:text-gray-200 hover:scale-103 transition duration-300"
            >
              {" "}
              Contact
            </Link>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
