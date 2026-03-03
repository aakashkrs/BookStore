import React from "react";
import { useAuth } from "../context/AuthProvider";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Logout() {
  const [authUser, setAuthUser] = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    try {
      setAuthUser(null);
      localStorage.removeItem("Users");

      toast.success("Logged out successfully 📚");

      // Redirect instead of reload
      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="px-4 py-2 rounded-lg 
      bg-amber-600 text-white 
      hover:bg-amber-700 
      transition duration-300 shadow-md"
    >
      Logout
    </button>
  );
}

export default Logout;