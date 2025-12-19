import React from "react";

const Experience = () => {
  return (
    <>
      <div className="bg-gradient-to-b from-gray-700 to-black lg:h-[50vh] sm:h-[37vh] text-white flex justify-center items-center">
        <h1 className="text-center font-bold ">
          <span className="text-blue-600 text-5xl">Work </span>
          <span className="text-5xl">Experience </span>
          <div className="text-center lg:w-[20vw] sm:w-[25vw] lg:mt-5 sm:mt-5 m-auto">
            <div className="h-[3px] w-full bg-gradient-to-r from-purple-800 to-white rounded-full"></div>
          </div>
        </h1>
      </div>

      <div className=" h-[40vh] flex justify-center items-center w-full text-white bg-gradient-to-t from-gray-700 to-black">
        <div className="h-[200px]  w-[60vw] p-4 rounded-xl bg-gradient-to-t from-gray-800 to-gray-900">
          <div className="flex justify-between">
            <h1 className="text-2xl font-bold">Frontend Web Developer</h1>
            <p className="px-6 py-2 bg-blue-700 rounded-xl">2025-Present </p>
          </div>
          <p className="text-lg mt-4 font-semibold capitalize">
            PrimeNest technology
          </p>
          <p className="mt-2">
            Leading Frontend development for enterprise clients, implementing
            modern framework and also a team leader also know about managing
            team and distribute work to team and get updates from team using
            watsapp goup
          </p>
        </div>
      </div>
    </>
  );
};

export default Experience;
