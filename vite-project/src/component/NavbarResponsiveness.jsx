import React, { useState } from "react";

function NavbarResponsiveness() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  return (
    <div className={`${theme} min-h-screen`}>
      {/* Navbar */}
      <div className="flex items-center justify-between text-slate-900 dark:bg-slate-900 dark:text-white px-10">
        <div className="font-bold">Logo</div>

        {/* Desktop Nav */}
        <div className="hidden sm:flex gap-10 pt-5">
          <span className="hover:bg-slate-500 cursor-pointer hover:px-3 hover:py-1 hover:rounded-2xl">
            Home
          </span>
          <span className="hover:bg-slate-500 cursor-pointer hover:px-3 hover:py-1 hover:rounded-2xl">
            About
          </span>
          <span className="hover:bg-slate-500 cursor-pointer hover:px-3 hover:py-1 hover:rounded-2xl">
            Contact
          </span>
          <button
            className="text-xl cursor-pointer pr-10"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? "🔆" : "🌙"}
          </button>
        </div>

        <button
          className="text-xl cursor-pointer sm:hidden"
          onClick={() => setOpen(!open)}
        >
          <i className="fa fa-bars"></i>
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className="flex flex-col items-center gap-2  text-slate-900 dark:bg-slate-900 dark:text-white  p-4 sm:hidden">
          <span>Home</span>
          <span>About</span>
          <span>Contact</span>
          <button
            className="text-xl cursor-pointer"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? "🔆" : "🌙"}
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 text-white dark:bg-slate-900 dark:text-white p-6 gap-6 text-center font-semibold text-2xl sm:text-sm">
        <div className="bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500 cursor-pointer">
          Feature One
        </div>
        <div className="bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500 cursor-pointer">
          Feature Two
        </div>
        <div className="bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500 cursor-pointer">
          Feature Three
        </div>
        <div className="bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500 cursor-pointer">
          Feature Four
        </div>
        <div className="bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500 cursor-pointer">
          Feature Five
        </div>
        <div className="bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500 cursor-pointer">
          Feature Six
        </div>
      </div>
    </div>
  );
}

export default NavbarResponsiveness;
