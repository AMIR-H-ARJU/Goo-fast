import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX, FiBell } from "react-icons/fi";
import { FaSearch, FaStudiovinari } from "react-icons/fa";
import navPic from '../../assets/banner/tiny-deliveryman.png'
import Logo from "../../logo";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Send Parcel", path: "/send" },
    { name: "Be a Rider", path: "/rider" },
    { name: "Our Coverage", path: "/coverage" },
    { name: "About Us", path: "/about" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-200/30 h-23 md:h-27 lg:h-34 backdrop-blur-md border-b border-white/20">
      {/* Logo Section - same glassy gradient for all devices */}
      <div
        style={{
          clipPath: "polygon(80% 0, 0 0, 0 95%)",
          WebkitClipPath: "polygon(80% 0, 0 0, 0 95%)",
        }}
        className="flex items-center justify-left md:justify-start px-2 md:px-6 py-6 bg-gradient-to-r from-indigo-700/80 via-sky-600/70 to-cyan-400/70 backdrop-blur-xl border-b border-white/10 shadow-lg"
      >
        <Logo></Logo>
      </div>
      <div className="absolute  top-5 right-60 hidden lg:block"
        >
        <img className="h-15 w-30 rounded-xl " src={navPic} alt="" />
      </div>

      {/* Main Nav Area */}
      <div className="max-w-[95%] lg:max-w-[90%] mx-auto px-4 md:px-6 py-2">
        <div className="flex items-center  lg:-translate-y-12 md:justify-between">
          {/* Desktop Nav Links */}
          <div className="hidden mt-9 lg:flex items-center  space-x-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${isActive
                    ? "bg-white/80 text-indigo-800 shadow-md"
                    : "text-black/90 hover:text-black/70 hover:bg-white/10"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop Right Side */}
          <div className="hidden lg:flex translate-y-4 items-center gap-5">
            <FiBell className=" text-2xl cursor-pointer text-slate-600 hover:text-slate-500 transition duration-100" />
            <div className="relative space-x-5">
              <input
                type="text"
                placeholder="Track Parcel..."
                className="rounded-full outline-1 bg-white/80 pl-4 pr-10  py-1 text-sm text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-300"
              />
              <FaSearch className="absolute right-25 top-2.5 text-slate-500 text-sm" />
              <button className="bg-cyan-400 text-white font-semibold px-4 py-1 rounded-full hover:bg-cyan-500 transition">
                Login
              </button>
            </div>
          </div>

          {/* Mobile & Tablet Header (≤768px) */}
          <div className="flex  -translate-y-10 md:-translate-y-7 pl-15  gap-4 md:mx-auto lg:hidden items-center justify-between w-full">

            <div className="relative w-full flex-1 md:flex mx-3  md:translate-x-10 translate-x-10 justify-center mt-1 items-center gap-4">
              <input
                type="text"
                placeholder="Track Parcel..."
                className="w-4/4 md:w-3/4 text-center outline-1 cursor-pointer -translate-x-10 rounded-full bg-white/80 pl-4  py-1 text-sm text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-300"
              />
              <FaSearch className="absolute hidden md:block top-2 text-slate-400 text-sm" />
              <FiBell className="text-slate-400 hover:text-slate-500 transition duration-100 text-xl hidden md:block mr-2 cursor-pointer" />
              <button className="bg-cyan-400 hidden md:flex text-white font-semibold px-4 py-1 rounded-full hover:bg-cyan-500 transition">
                Login
              </button>
            </div>
            <FiBell className=" text-2xl text-slate-400 hover:text-slate-500 transition duration-100 md:hidden  cursor-pointer" />

            <button
              className="text-white text-2xl ml-2 md:ml-8"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX className="text-black" /> : <FiMenu className="text-black" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu (Animated Dropdown) */}
        <div
          className="lg:hidden overflow-hidden  shadow-xl rounded  transition-[max-height] duration-300"
          style={{ maxHeight: isOpen ? "640px" : "0px" }}

        >


          {/* Menu Links */}
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2 p-2 rounded-md  text-black   font-medium transition-all ${isActive
                  ? "bg-white/80 text-indigo-800 shadow-md"
                  : "text-black/90 hover:text-black/70 hover:bg-white/10"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Bottom row: Bell + Login */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <FiBell className="text-white text-xl hidden" />
            <button className="bg-white/90 text-indigo-700 md:hidden outline-1 font-semibold px-2 mb-4 ml-4 rounded-full hover:bg-white transition">
              Login
            </button>
          </div>
        </div>
      </div>

      {/* Very Small Screen Tweaks */}
      <style>{`
        @media (max-width: 430px) {
          nav input[placeholder] {
            font-size: 12px;
          }
          nav input[type="text"] {
            padding-top: 6px;
            padding-bottom: 6px;
          }
          .flex.items-center.justify-center.md\\:justify-start {
            padding-left: 0.75rem;
            padding-right: 0.75rem;
          }
          h1 {
            font-size: 1.6rem !important;
          }
        }
      `}</style>
    </nav>
  );
}
