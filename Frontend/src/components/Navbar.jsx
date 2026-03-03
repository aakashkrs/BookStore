import React, { useEffect, useState } from "react";
import Login from "./Login";
import Logout from "./Logout";
import { useAuth } from "../context/AuthProvider";

function Navbar() {
  const [authUser] = useAuth();

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const [sticky, setSticky] = useState(false);

  // Theme Effect
  useEffect(() => {
    const root = document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  // Sticky Navbar
  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = (
    <>
      <li><a href="/">Home</a></li>
      <li><a href="/course">Courses</a></li>
      <li><a href="/contact">Contact</a></li>
      <li><a href="/about">About</a></li>
    </>
  );

  return (
    <div
      className={`max-w-screen-2xl container mx-auto md:px-20 px-4 fixed top-0 left-0 right-0 z-50 transition-all duration-300
      ${theme === "dark"
        ? "bg-[#2a282e] text-gray-200"
        : "bg-[#f5e6cc] text-gray-800"}
      ${sticky ? "shadow-lg" : ""}
      `}
    >
      <div className="navbar">

        {/* Left Section */}
        <div className="navbar-start">

          {/* Mobile Dropdown */}
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              ☰
            </div>
            <ul
              tabIndex={0}
              className={`menu menu-sm dropdown-content mt-3 p-2 shadow rounded-box w-52
              ${theme === "dark"
                ? "bg-[#2a282e]"
                : "bg-[#fdf6e3]"}`}
            >
              {navItems}
            </ul>
          </div>

          {/* Logo */}
          <a className="text-2xl font-serif font-bold tracking-wide cursor-pointer">
            BPIT <span className="text-amber-600">Library</span>
          </a>
        </div>

        {/* Right Section */}
        <div className="navbar-end space-x-4">

          {/* Desktop Menu */}
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              {navItems}
            </ul>
          </div>

          {/* Search */}
          <div className="hidden md:block">
            <input
              type="text"
              placeholder="Search books..."
              className={`px-3 py-2 rounded-md border outline-none
              ${theme === "dark"
                ? "bg-[#1c1b1f] border-gray-600 text-gray-200"
                : "bg-white border-gray-300 text-gray-800"}`}
            />
          </div>

          {/* Theme Toggle */}
          <label className="cursor-pointer flex items-center">
            <input
              type="checkbox"
              className="hidden"
              checked={theme === "dark"}
              onChange={() =>
                setTheme(theme === "dark" ? "light" : "dark")
              }
            />
            {theme === "dark" ? (
                <span className="text-3xl text-amber-600">🌚</span>
              ) : (
                <span className="text-3xl text-yellow-500">🌞</span>
              )}
          </label>

          {/* Auth Section */}
          {authUser ? (
            <Logout />
          ) : (
            <>
              <button
                className="bg-amber-600 text-white px-4 py-2 rounded-md hover:bg-amber-700 transition"
                onClick={() =>
                  document.getElementById("my_modal_3").showModal()
                }
              >
                Login
              </button>
              <Login />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;