import React from "react";
import { FaReact } from "react-icons/fa6";
import { FaTools } from "react-icons/fa";
import { FaCloud } from "react-icons/fa6";
import { FaCircleNodes } from "react-icons/fa6";

const Skills = () => {
  let skillsdata = [
    {
      name: "Fontend Web Developer",
      description:
        "Building responsive and interactive user interfaces with modern frameworks",
      icons: <FaReact size={60} />,
      techused: ["React js", "Tailwind css", "HTML5", "CSS3", "Javascript XML"],
    },
    {
      name: "Tools and Technologies",
      description:
        "Essential tools and technologies I use in my development workflow.",
      icons: <FaTools size={55} />,
      techused: ["Git & GitHub", "VS Code", "Postman", "Vite", "ESLint"],
    },
    {
      name: "Cloud and DevOps",
      description: "Deploying and managing applications in cloud environments",
      icons: <FaCloud size={55} />,
      techused: ["CI/CD", "Cloud Hosting"],
    },
    {
      name: "Backend Development",
      description:
        "Deploying express server and handle request and response using middlewares ",
      icons: <FaCircleNodes size={55} />,
      techused: ["Node js", "Express", "Mongo db", "middleWare"],
    },
  ];

  return (
    <>
      <div className="bg-gradient-to-b from-gray-700 to-black lg:h-[50vh] sm:h-[37vh] text-white flex justify-center items-center">
        <h1 className="text-center font-bold ">
          <span className="text-blue-600 text-5xl">My </span>
          <span className="text-5xl">Skills</span>
          <div className="text-center lg:w-[20vw] sm:w-[25vw] lg:mt-5 sm:mt-5 m-auto">
            <div className="h-[3px] w-full bg-gradient-to-r from-purple-800 to-white rounded-full"></div>
          </div>
          <p className="mt-3 text-2xl">
            Technologies I work with to bring ideas to life
          </p>
        </h1>
      </div>

      <div className="grid grid-cols-3 gap-12 pl-8 pr-8 pt-5 pb-5 bg-gradient-to-b from-black to-gray-500 text-white">
        {skillsdata.map((items, index) => (
          <div
            key={index}
            className="hover:scale-105 transition duration-300 h-[56vh] w-full p-5 bg-gray-800 rounded-xl"
          >
            <div className="flex gap-4 p-2 items-center">
              <span>{items.icons}</span>
              <h1 className="font-bold text-xl">{items.name}</h1>
            </div>

            <p className="pt-4 text-lg text-gray-300 pl-2">
              {items.description}
            </p>

            <div className="flex flex-wrap mt-4 gap-2">
              {items.techused.map((tech, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-xl text-white text-sm
                  bg-gradient-to-r from-purple-900 to-gray-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Skills;
