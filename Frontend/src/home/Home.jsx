import React from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Freebook from "../components/Freebook";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      {/* Page Content */}
      <div className="
      bg-[#fdf6e3] text-gray-800
      dark:bg-[#1c1b1f] dark:text-gray-200
      transition-colors duration-300">

        <Banner />
        <Freebook />

      </div>

      <Footer />
    </>
  );
}

export default Home;