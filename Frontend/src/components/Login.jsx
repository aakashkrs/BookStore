import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await axios.post(
        "http://localhost:4000/user/login",
        {
          email: data.email,
          password: data.password,
        }
      );

      if (res.data) {
        toast.success("Login Successful 📚");

        localStorage.setItem(
          "Users",
          JSON.stringify(res.data.user)
        );

        document.getElementById("my_modal_3").close();

        // Instead of reload, better approach:
        setTimeout(() => {
          window.location.href = "/";
        }, 1000);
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
    <dialog id="my_modal_3" className="modal">
      <div
        className="modal-box rounded-xl transition-colors duration-300
        bg-[#fdf6e3] text-gray-800
        dark:bg-[#2a282e] dark:text-gray-200"
      >
        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Close Button */}
          <button
            type="button"
            onClick={() =>
              document.getElementById("my_modal_3").close()
            }
            className="absolute right-4 top-4 text-lg hover:text-amber-600"
          >
            ✕
          </button>

          <h3 className="font-serif font-bold text-2xl text-center">
            Login to BPIT Library
          </h3>

          {/* Email */}
          <div className="mt-6 space-y-2">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-lg border outline-none
              bg-white border-gray-300
              dark:bg-[#1c1b1f] dark:border-gray-600 dark:text-gray-200"
              {...register("email", { required: true })}
            />
            {errors.email && (
              <span className="text-sm text-red-500">
                Email is required
              </span>
            )}
          </div>

          {/* Password */}
          <div className="mt-4 space-y-2">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 rounded-lg border outline-none
              bg-white border-gray-300
              dark:bg-[#1c1b1f] dark:border-gray-600 dark:text-gray-200"
              {...register("password", { required: true })}
            />
            {errors.password && (
              <span className="text-sm text-red-500">
                Password is required
              </span>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-between items-center mt-6">
            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-amber-600 text-white 
              hover:bg-amber-700 transition duration-300 shadow-md"
            >
              Login
            </button>

            <p className="text-sm">
              Not registered?{" "}
              <Link
                to="/signup"
                className="text-amber-600 underline"
              >
                Signup
              </Link>
            </p>
          </div>

        </form>
      </div>
    </dialog>
  );
}

export default Login;