import React from "react";
import { FaFacebookSquare } from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";
import { FaYoutube } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  phone: yup
    .string()
    .required("Contact number is required")
    .matches(/^[0-9]+$/, "Only numbers allowed")
    .min(10, "Must be at least 10 digits"),
  email: yup.string().email("Invalid email").required("Email is required"),
  message: yup.string().required("Message is required"),
});

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    reset();
  };

  return (
    <>
      <div className="bg-gradient-to-b from-gray-700 to-black lg:h-[50vh] sm:h-[37vh] text-white flex justify-center items-center">
        <h1 className="text-center font-bold ">
          <span className="text-blue-600 text-5xl">Contact </span>
          <span className="text-5xl">Us </span>
          <div className="text-center lg:w-[20vw] sm:w-[25vw] lg:mt-5 sm:mt-5 m-auto">
            <div className="h-[3px] w-full bg-gradient-to-r from-purple-800 to-white rounded-full"></div>
          </div>
        </h1>
      </div>

      <div className="  flex justify-around p-10 bg-gradient-to-b from-black to-gray-500 ">
        <div className=" w-[40vw]  ">
          <h1 className="lg:text-3xl sm:text-xl font-bold pb-5 p-2 text-white">
            We're Ready, Let's Talk.
          </h1>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="max-w-2xl  bg-gradient-to-b from-gray-200 to-gray-500 p-6 rounded-md
             h-[520px] overflow-y-auto"
          >
            {/* Name */}
            <input
              type="text"
              placeholder="Enter  your name here"
              {...register("name")}
              className="w-full border p-3 mb-2 rounded outline-none focus:ring-2 focus:ring-pink-400"
            />
            <p className="text-red-500 text-sm mb-3 ">{errors.name?.message}</p>

            {/* Contact */}
            <input
              type="text"
              placeholder="Enter your contact number here"
              {...register("phone")}
              className="w-full border p-3 mb-2 rounded outline-none focus:ring-2 focus:ring-pink-400"
            />
            <p className="text-red-500 text-sm mb-3 ">
              {errors.phone?.message}
            </p>

            {/* Email */}
            <input
              type="email"
              placeholder="Enter  your email here"
              {...register("email")}
              className="w-full border p-3 mb-2 rounded outline-none focus:ring-2 focus:ring-pink-400"
            />
            <p className="text-red-500 text-sm mb-3 ">
              {errors.email?.message}
            </p>

            {/* Message */}
            <textarea
              rows="5"
              placeholder="Enter  your message here"
              {...register("message")}
              className="w-full border p-3 mb-2 rounded resize-none outline-none focus:ring-2 focus:ring-pink-400"
            />
            <p className="text-red-500 text-sm mb-4 ">
              {errors.message?.message}
            </p>

            {/* Button */}
            <button
              type="submit"
              className="bg-gradient-to-r from-purple-900 to-gray-600 text-white text-xl hover:scale-103 cursor-pointer transition duration-300  hover:gray-200 px-8 py-3 rounded-full font-bold "
            >
              SEND MESSAGE
            </button>
          </form>
        </div>
        <div className="lg:h-[80vh] w-[40vw] contact-info text-white">
          <h1 className="lg:text-3xl sm:text-xl font-bold lg:pt-45 sm:pt-33 pl-1">
            Contact Info
          </h1>
          <div className="pt-5 pl-2">
            <h3 className="lg:text-xl sm:text-sm font-bold">Address</h3>
            <p className="pt-2">
              MM Alam Rd, Theh Block J Gulberg III, Lahore, Pakistan
            </p>
          </div>
          <div className="p-2">
            <h3 className="lg:text-xl sm:text-sm font-bold">Email</h3>
            <p className="pt-2">basitiqbal690@gmail.com</p>
          </div>

          <div className="p-2">
            <h3 className="lg:text-xl sm:text-sm font-bold">Call Us</h3>
            <p className="pt-2">+92 3264789803</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
