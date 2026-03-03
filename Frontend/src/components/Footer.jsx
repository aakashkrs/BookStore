import React from "react";

function Footer() {
  return (
    <div className="mt-10">
      <hr className="border-gray-300 dark:border-gray-700" />

      <footer
        className="p-10 text-center transition-colors duration-300
        bg-[#f5e6cc] text-gray-800
        dark:bg-[#2a282e] dark:text-gray-200"
      >
        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-6 font-medium">
          <a
            href="https://bpitind.bpitindia.ac.in/?page_id=10633"
            className="hover:text-amber-600 transition"
          >
            About Us
          </a>
          <a className="hover:text-amber-600 transition">Contact</a>
          <a className="hover:text-amber-600 transition">Jobs</a>
          <a className="hover:text-amber-600 transition">Press Kit</a>
        </nav>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-6 text-xl">
          <a className="hover:text-amber-500 transition cursor-pointer">🐦</a>
          <a className="hover:text-amber-500 transition cursor-pointer">▶️</a>
          <a className="hover:text-amber-500 transition cursor-pointer">📘</a>
        </div>

        {/* Contact Info */}
        <div className="mt-6 text-sm opacity-80">
          <p>📞 011-2757 1080 | 011-2757 2900</p>
          <p>
            📍 PSP-4, Dr. KN Katju Marg, Sector-17, Rohini, New Delhi-110089
          </p>
          <p>✉️ bpitindia@yahoo.com</p>
        </div>

        {/* Bottom Line */}
        <div className="mt-6 text-xs opacity-60">
          <p>© {new Date().getFullYear()} BPIT Library. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Footer;