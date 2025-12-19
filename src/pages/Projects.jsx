import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Projects = () => {
  const technologyData = [
    {
      description:
        "A personal portfolio to showcase my projects, skills and blog with dark & light mode support",
      title: "Technology used",
      techused: ["React js", "Tailwind css", "React hook forms", "Routing"],
      image: "portfolio.png",
    },
    {
      description: "A real-time PAK JEDDAH PORTA CABIN website using React",
      title: "Technology used",
      techused: ["React js", "Tailwind css", "Routing", "Redux toolkit"],
      image: "jpc.png",
    },
    {
      description:
        "A POS system to manage transactions, track sales, and control inventory",
      title: "Technology used",
      techused: [
        "React js",
        "Tailwind css",
        "React hook forms + Yup",
        "Routing",
        "Redux toolkit",
      ],
      image: "pos.png",
    },
  ];

  return (
    <>
      {/* HEADER */}
      <div className="bg-gradient-to-b from-gray-700 to-black lg:h-[50vh] sm:h-[37vh] text-white flex justify-center items-center">
        <h1 className="text-center font-bold">
          <span className="text-blue-600 text-5xl">My </span>
          <span className="text-5xl">Projects</span>

          <div className="text-center lg:w-[20vw] sm:w-[25vw] mt-5 m-auto">
            <div className="h-[3px] w-full bg-gradient-to-r from-purple-800 to-white rounded-full"></div>
          </div>
        </h1>
      </div>

      {/* PROJECT CARDS */}
      <div className="pt-16 px-10 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-gradient-to-t from-gray-700 to-black text-white pb-10">
        {technologyData.map((item, index) => (
          <div
            key={index}
            className="
              group
              relative
              h-full
              rounded-xl
              p-6
              bg-gray-900
              overflow-hidden
              shadow-md
              transition-all duration-500
              hover:scale-103
            "
          >
            {/* CONTENT */}
            <div className="relative z-10 transition-opacity duration-300 group-hover:opacity-0">
              <p className="text-sm min-h-[60px]">{item.description}</p>

              <h1 className="font-bold mt-4 text-xl">{item.title}</h1>

              <div className="flex flex-wrap mt-3 gap-2">
                {item.techused.map((tech, i) => (
                  <span
                    key={i}
                    className="px-6 py-2 rounded-xl text-white text-sm 
                    bg-gradient-to-r from-purple-900 to-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-4">
                <button className="px-14 py-2 bg-gradient-to-r from-purple-900 to-gray-800 rounded-full font-semibold">
                  Demo
                </button>

                <Link
                  to="https://github.com/basitiqbal690"
                  className="px-14 py-2 bg-gradient-to-b from-green-800 to-green-800 rounded-full font-semibold"
                >
                  Code
                </Link>
              </div>
            </div>

            {/* IMAGE ON HOVER */}
            <div
              className="
                absolute inset-0
                opacity-0
                group-hover:opacity-100
                transition-opacity duration-500
                bg-white
                flex items-center justify-center
              "
            >
              <img
                src={item.image}
                alt="Project Preview"
                className="
                  w-full h-full
                  transform scale-110
                  group-hover:scale-100
                  transition-transform duration-500
                "
              />
            </div>
          </div>
        ))}
      </div>

      {/* VIEW MORE */}
      <div className="pt-6 pb-5 flex justify-center bg-gradient-to-t from-gray-700 to-black">
        <Link
          to="https://github.com/basitiqbal690"
          className="flex px-14 py-4 bg-gradient-to-b from-purple-900 to-gray-700 hover:scale-105 transition duration-300 rounded-full font-semibold"
        >
          View More Projects
          <FaArrowRight className="ml-2 mt-1" />
        </Link>
      </div>
    </>
  );
};

export default Projects;
