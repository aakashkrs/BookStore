import React from "react";
import banner from "../../public/bpit_library.jpeg";

function Banner() {
  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 
    flex flex-col md:flex-row items-center my-16">

      {/* Left Content */}
      <div className="w-full md:w-1/2 order-2 md:order-1 mt-10 md:mt-24 space-y-8">

        <h1 className="text-3xl md:text-5xl font-serif font-bold leading-tight">
          Welcome to{" "}
          <span className="text-amber-600">BPIT Library</span>
          <br />
          Discover Something New Every Day 📚
        </h1>

        <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          BPIT Library consists of a Central Library and four departmental libraries
          supporting teaching, research, and innovation. Established in 2007,
          it offers a rich collection of Books, Novels, Journals, Newspapers,
          and a fully equipped Digital Library.
        </p>

        {/* Email Input */}
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-3 rounded-lg border outline-none w-full
            bg-white text-gray-800 border-gray-300
            dark:bg-[#2a282e] dark:text-gray-200 dark:border-gray-600"
          />

          <button className="px-6 py-3 rounded-lg bg-amber-600 text-white 
          hover:bg-amber-700 transition duration-300 shadow-md">
            Get Started
          </button>
        </div>

      </div>

      {/* Right Image */}
      <div className="w-full md:w-1/2 order-1 md:order-2 mt-16 md:mt-20 flex justify-center">

        <img
          src={banner}
          alt="BPIT Library"
          className="md:w-[550px] md:h-[460px] rounded-2xl shadow-2xl 
          object-cover hover:scale-105 transition duration-500"
        />

      </div>
    </div>
  );
}

export default Banner;