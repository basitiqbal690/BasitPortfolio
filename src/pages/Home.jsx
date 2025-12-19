import React from "react";

const Home = () => {
  return (
    <>
      <div className=" flex justify-around pt-15 bg-gradient-to-b from-gray-700 to-black">
        <div className=" h-[80vh] w-[42vw] text-white  ">
          <h1 className="text-5xl font-extrabold pt-10">
            Hey, I am Basit Iqbal
          </h1>
          <p className="text-2xl pt-3 font-bold">Frontend Web Developer</p>
          <p className="font-bold pt-10 text-2xl">
            I create stunning Web experiences with modern technologies and
            innovation design with fully responsivess design
          </p>

          <div className="pt-15">
            <button className=" py-2 px-5 mr-5 text-xl font-bold text-white bg-gradient-to-b from-green-800 to-green-500 rounded-xl hover:scale-98 cursor-pointer">
              View Work
            </button>
            <button className=" py-2 px-5 mr-5 text-xl font-bold text-white bg-gradient-to-r from-purple-700 to-gray-600 rounded-xl hover:scale-98 cursor-pointer ">
              Contact me
            </button>
          </div>
        </div>

        <div className=" flex justify-center items-center">
          <img
            src="profile-img.jpeg"
            alt=""
            className="h-[48vh] w-[20vw] rounded-full animate-float"
          />
        </div>
      </div>
    </>
  );
};

export default Home;
