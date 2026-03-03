import React, { useEffect, useState } from "react";
import localList from "../../public/list.json"; // fallback data (keep in project)
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import axios from "axios";
import Cards from "./Cards";

function Freebook() {
  const [book, setBook] = useState([]);
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // mark mounted so Slider can render only on client
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const getBook = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await axios.get("http://localhost:4001/book", {
          // optional: include this to show CORS errors in console
          // withCredentials: true
        });

        console.log("API response (http://localhost:4001/book):", res.data);

        // defensive: handle both arrays and object shapes
        const payload = Array.isArray(res.data) ? res.data : res.data?.books ?? [];

        const filtered = payload.filter((d) => {
          // defensive checks: log the category so you can see values
          // and do a case-insensitive match for 'free'
          // also avoid exceptions if d is null
          const cat = d && d.category ? String(d.category).toLowerCase() : "";
          return cat === "free";
        });

        if (filtered.length > 0) {
          setBook(filtered);
        } else {
          console.warn("No 'free' items found from API. Falling back to local list.");
          // fallback to local JSON if API returned empty or no matching items
          const localFiltered = (Array.isArray(localList) ? localList : [])
            .filter((d) => (d?.category || "").toLowerCase() === "free");
          setBook(localFiltered);
        }
      } catch (err) {
        console.error("Error fetching books from API:", err);
        setError(err);
        // fallback to local JSON file
        const localFiltered = (Array.isArray(localList) ? localList : [])
          .filter((d) => (d?.category || "").toLowerCase() === "free");
        setBook(localFiltered);
      } finally {
        setLoading(false);
      }
    };

    getBook();
  }, []);

  // slider settings (kept same)
  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  // render
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div>
          <h1 className="font-semibold text-xl pb-2">Free Offered Courses</h1>
          <p>
            Every book in this library is offered at no cost. You are free to
            read, download, and use them directly from our online web library.
          </p>
        </div>

        <div className="mt-6">
          {loading ? (
            <div className="py-8">Loading...</div>
          ) : mounted ? (
            book && book.length > 0 ? (
              <Slider {...settings}>
                {book.map((item, idx) => (
                  // use a fallback key if item.id is not available
                  <Cards item={item} key={item.id ?? item._id ?? idx} />
                ))}
              </Slider>
            ) : (
              <div className="py-8">
                <p>No free books available (checked API and local fallback).</p>
                {error && (
                  <p className="text-xs text-red-500">
                    Error fetching from API — check console for details.
                  </p>
                )}
                <p className="text-xs opacity-70">
                  Tip: make sure your backend at <code>http://localhost:4001/book</code> is running
                  and returning an array of book objects with a <code>category</code> field equal to{" "}
                  <code>"free"</code>.
                </p>
              </div>
            )
          ) : (
            // not mounted (server side) — show nothing or a placeholder
            <div className="py-8">Loading...</div>
          )}
        </div>
      </div>
    </>
  );
}

export default Freebook;
