import React from "react";

const About = () => {
  let data = [
    {
      name: "Innovation",
      description:
        "I love creation unique solutions to complex problems with cutting edge technologies",
    },
    {
      name: "Design Oriented",
      description:
        "Beautiful Design and user experience are at the heart of everything i create.",
    },
    {
      name: "Clean Code",
      description:
        "I write maintainable, efficient code following bext practices  and modern patterns",
    },
  ];
  return (
    <>
      {/* <div className=" pt-15 bg-gradient-to-b from-gray-700 to-black"> */}
      <div className="bg-gradient-to-b from-gray-700 to-black lg:h-[50vh] sm:h-[37vh] text-white flex justify-center items-center">
        <h1 className="text-center font-bold ">
          <span className="text-blue-600 text-5xl">About </span>
          <span className="text-5xl">Me </span>
          <div className="text-center lg:w-[20vw] sm:w-[25vw] lg:mt-5 sm:mt-5 m-auto">
            <div className="h-[3px] w-full bg-gradient-to-r from-purple-800 to-white rounded-full"></div>
          </div>
          <p className="text-3xl  pt-3">
            get to know more about my background and passion
          </p>
        </h1>
      </div>

      <div className="text-white p-20 flex justify-around bg-gradient-to-t from-gray-700 to-black">
        <div className=" h-full rounded-2xl w-[40vw]">
          <img
            src="profile-img.jpeg"
            alt=""
            className="h-[140vh] w-[40vw] rounded-2xl"
          />
        </div>
        <div className="  w-[40vw] p-7 text-justify">
          <h1 className="font-bold text-2xl">My Journey</h1>
          <p className="pt-8">
            I am a passionate frontend web Developer with over 1 year experience
            creating digital solutions for businesses. My Jouerney started with
            basis HTML/CSS Websites and has evolved into building complex web
            applications with modern frameworks.
          </p>

          <p className="pt-8">
            When i'm not coding. you may find me exploring new technologies,
            contribute to open source projects, or sharing my knowledge through
            tech blogs and tutorial. I believe in continue learning and pushing
            boundries of what's possible on the web.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-10 ">
            {data.map((items, index) => (
              <div
                key={index}
                className=" hover:scale-103 transition duration-300 h-[36vh] w-full p-5 bg-gray-800 rounded-xl"
              >
                <h1 className="font-bold text-xl mt-4">{items.name}</h1>

                <p className="pt-4 text-sm text-gray-300">
                  {items.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* </div> */}
    </>
  );
};

export default About;
