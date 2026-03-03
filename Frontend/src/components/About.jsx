import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div
        className="min-h-screen px-6 md:px-20 py-28
        bg-[#fdf6e3] text-gray-800
        dark:bg-[#1c1b1f] dark:text-gray-200
        transition-colors duration-300"
      >
        <div className="max-w-4xl mx-auto">

          <h1 className="text-4xl md:text-5xl font-serif font-bold text-center">
            About <span className="text-amber-600">BPIT Library 📚</span>
          </h1>

          <p className="mt-8 text-lg leading-relaxed text-center">
            Established in 2007, BPIT Library supports academic excellence 
            by providing access to thousands of books, journals, 
            research materials, and digital resources.
          </p>

          <div className="mt-12 grid md:grid-cols-2 gap-8">

            <div className="p-6 rounded-xl shadow-lg bg-white dark:bg-[#2a282e]">
              <h3 className="text-xl font-semibold mb-3 text-amber-600">
                📚 Our Mission
              </h3>
              <p>
                To provide high-quality academic resources and create a 
                knowledge-driven environment for students and faculty.
              </p>
            </div>

            <div className="p-6 rounded-xl shadow-lg bg-white dark:bg-[#2a282e]">
              <h3 className="text-xl font-semibold mb-3 text-amber-600">
                🎓 Our Vision
              </h3>
              <p>
                To become a modern digital and physical knowledge hub 
                supporting innovation, research, and lifelong learning.
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default About;