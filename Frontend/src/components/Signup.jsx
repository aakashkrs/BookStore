import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Login from "./Login";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

function Signup() {
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await axios.post(
        "http://localhost:4000/user/signup",
        {
          fullname: data.fullname,
          email: data.email,
          password: data.password,
        }
      );

      if (res.data) {
        toast.success("Signup Successful 📚");

        localStorage.setItem(
          "Users",
          JSON.stringify(res.data.user)
        );

        navigate(from, { replace: true });
      }
    } catch (err) {
      if (err.response) {
        toast.error(err.response.data.message);
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4
      bg-[#fdf6e3] text-gray-800
      dark:bg-[#1c1b1f] dark:text-gray-200
      transition-colors duration-300"
    >
      <div
        className="w-full max-w-md p-8 rounded-2xl shadow-xl
        bg-white dark:bg-[#2a282e]"
      >
        <Link
          to="/"
          className="absolute top-6 right-6 text-lg hover:text-amber-600"
        >
          ✕
        </Link>

        <h2 className="text-3xl font-serif font-bold text-center mb-6">
          Create Your Library Account
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Name */}
          <div className="mb-4">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter your fullname"
              className="w-full mt-2 px-4 py-2 rounded-lg border outline-none
              bg-white border-gray-300
              dark:bg-[#1c1b1f] dark:border-gray-600 dark:text-gray-200"
              {...register("fullname", { required: true })}
            />
            {errors.fullname && (
              <p className="text-sm text-red-500 mt-1">
                Name is required
              </p>
            )}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full mt-2 px-4 py-2 rounded-lg border outline-none
              bg-white border-gray-300
              dark:bg-[#1c1b1f] dark:border-gray-600 dark:text-gray-200"
              {...register("email", { required: true })}
            />
            {errors.email && (
              <p className="text-sm text-red-500 mt-1">
                Email is required
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mb-6">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full mt-2 px-4 py-2 rounded-lg border outline-none
              bg-white border-gray-300
              dark:bg-[#1c1b1f] dark:border-gray-600 dark:text-gray-200"
              {...register("password", { required: true })}
            />
            {errors.password && (
              <p className="text-sm text-red-500 mt-1">
                Password is required
              </p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-amber-600 text-white 
            hover:bg-amber-700 transition duration-300 shadow-md"
          >
            Signup
          </button>

          {/* Login Link */}
          <p className="text-center mt-6 text-sm">
            Already have an account?{" "}
            <button
              type="button"
              className="text-amber-600 underline"
              onClick={() =>
                document.getElementById("my_modal_3").showModal()
              }
            >
              Login
            </button>
          </p>

        </form>

        <Login />
      </div>
    </div>
  );
}

export default Signup;