import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import toast from "react-hot-toast";

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message sent successfully 📩");
  };

  return (
    <>
      {/* Navbar */}
      <Navbar />

      <div
        className="min-h-screen px-6 md:px-20 py-28
        bg-[#fdf6e3] text-gray-800
        dark:bg-[#1c1b1f] dark:text-gray-200
        transition-colors duration-300"
      >
        <div className="max-w-3xl mx-auto">

          <h1 className="text-4xl md:text-5xl font-serif font-bold text-center">
            Contact <span className="text-amber-600">Us 📞</span>
          </h1>

          <form
            onSubmit={handleSubmit}
            className="mt-10 p-8 rounded-xl shadow-lg
            bg-white dark:bg-[#2a282e]"
          >
            <div className="mb-6">
              <label>Name</label>
              <input
                type="text"
                required
                className="w-full mt-2 px-4 py-2 rounded-lg border outline-none
                bg-white border-gray-300
                dark:bg-[#1c1b1f] dark:border-gray-600"
              />
            </div>

            <div className="mb-6">
              <label>Email</label>
              <input
                type="email"
                required
                className="w-full mt-2 px-4 py-2 rounded-lg border outline-none
                bg-white border-gray-300
                dark:bg-[#1c1b1f] dark:border-gray-600"
              />
            </div>

            <div className="mb-6">
              <label>Message</label>
              <textarea
                rows="4"
                required
                className="w-full mt-2 px-4 py-2 rounded-lg border outline-none
                bg-white border-gray-300
                dark:bg-[#1c1b1f] dark:border-gray-600"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-amber-600 text-white 
              hover:bg-amber-700 transition duration-300"
            >
              Send Message
            </button>
          </form>

        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default Contact;