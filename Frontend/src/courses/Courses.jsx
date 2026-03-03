import React from "react";
import Navbar from "../components/Navbar";
import Course from "../components/Course";
import Footer from "../components/Footer";

function Courses() {
  return (
    <>
      <Navbar />

      {/* Content Section */}
      <div className="min-h-screen pt-24 px-4 md:px-20
      bg-[#fdf6e3] text-gray-800
      dark:bg-[#1c1b1f] dark:text-gray-200
      transition-colors duration-300">

        <Course />

      </div>

      <Footer />
    </>
  );
}

export default Courses;