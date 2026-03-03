import React from "react";

function Cards({ item }) {
  return (
    <div className="mt-4 my-3 p-3">
      <div
        className="w-92 h-[340px] flex flex-col rounded-xl shadow-lg 
        bg-white 
        dark:bg-[#2a282e] 
        text-gray-800 
        dark:text-gray-200 
        hover:scale-105 duration-200 border border-gray-200 dark:border-gray-700"
      >
        {/* Image */}
        <figure className="h-40 overflow-hidden rounded-t-xl">
          <img
            src={item.image}
            alt={item.name || "book image"}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </figure>

        {/* Body */}
        <div className="p-4 flex flex-col justify-between flex-grow">
          <div>
            <h2 className="text-lg font-serif font-semibold line-clamp-1">
              {item.name}
              <span className="ml-2 px-2 py-1 text-xs rounded-full bg-amber-100 text-amber-700 dark:bg-amber-700 dark:text-white">
                {item.category}
              </span>
            </h2>

            <p className="text-sm opacity-80 line-clamp-1 mt-1">
              Branch: {item.branch}
            </p>

            <p className="text-sm mt-1 line-clamp-2">
              {item.title}
            </p>
          </div>

          {/* Bottom Section */}
          <div className="flex justify-between items-center mt-3">
           <span className="px-2 py-1 text-sm border rounded-md border-amber-600 text-amber-600 dark:border-amber-400 dark:text-amber-400">
            ₹{item.price}
          </span>

            <button className="px-4 py-1 rounded-full bg-amber-600 text-white hover:bg-amber-700 duration-200">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cards;