import React, { useEffect, useState } from "react";
import Cards from "./Cards";
import axios from "axios";
import { Link } from "react-router-dom";

function Course() {
  const [book, setBook] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get("http://localhost:4000/book");
        setBook(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    getBook();
  }, []);

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">

      {/* Heading Section */}
      <div className="mt-28 text-center">
        <h1 className="text-3xl md:text-5xl font-serif font-bold">
          Explore Our{" "}
          <span className="text-amber-600">Library Collection 📚</span>
        </h1>

        <p className="mt-6 max-w-3xl mx-auto text-gray-700 dark:text-gray-300 leading-relaxed">
          Discover a wide range of academic and reference books carefully
          curated to support your learning journey. Expand your knowledge,
          explore new topics, and find the resources you need.
        </p>

        
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="flex justify-center mt-16">
          <span className="loading loading-spinner text-amber-600"></span>
        </div>
      ) : (
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {book.map((item) => (
            <Cards key={item._id} item={item} />
          ))}
        </div>
      )}

      <div className="mt-8 flex justify-center">
        <Link to="/">
          <button
            className="px-6 py-3 rounded-lg bg-amber-600 text-white
            hover:bg-amber-700 transition duration-300 shadow-md"
          >
            Back to Home
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Course;