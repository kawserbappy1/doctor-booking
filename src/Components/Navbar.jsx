import { TfiMenuAlt } from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import logo from "../assets/logo.png";
import { useState } from "react";
import { Link, NavLink } from "react-router";
const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <div className="bg-[#efefef] fixed top-0 left-0 w-full z-50">
      <nav className="max-w-[1280px] mx-auto flex items-center justify-between h-16 px-2">
        {/* Logo here */}
        <div>
          <Link to={"/"} className="flex items-center gap-2">
            <img src={logo} />
            <h1 className="text-3xl font-[800]">Phudu</h1>
          </Link>
        </div>
        {/* Destop menu bar  */}
        <div className="hidden md:flex">
          <ul className="flex items-center gap-4">
            <li>
              <NavLink to={"/"} className="text-[18px] text-[#0f0f0f] font-[500]">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to={"/booking"} className="text-[18px] text-[#0f0f0f] font-[500]">
                My Booking
              </NavLink>
            </li>
            <li>
              <NavLink to={"/blogs"} className="text-[18px] text-[#0f0f0f] font-[500]">
                Blogs
              </NavLink>
            </li>
            <li>
              <NavLink to={"/contact"} className="text-[18px] text-[#0f0f0f] font-[500]">
                Contact
              </NavLink>
            </li>
          </ul>
        </div>

        {/* menu Button  */}
        <div className="hidden md:flex">
          <button className="cursor-pointer px-7 py-3 rounded-full bg-[#176AE5] text-white">Emergency</button>
        </div>

        {/* Mobile Menu Icon  */}
        <div className="md:hidden z-50">
          <button onClick={() => setOpenMenu(!openMenu)}>
            {openMenu ? (
              <GrClose className="text-2xl cursor-pointer" />
            ) : (
              <TfiMenuAlt className="text-2xl cursor-pointer" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu  */}
      <div
        className={`md:hidden absolute top-0 w-full bg-[#efefef] h-[100vh] ${
          openMenu ? "left-0" : "-left-[100%]"
        } duration-500 transition-all`}
      >
        <ul className="flex flex-col justify-center items-center gap-4 py-20">
          <li>
            <a href="" className="text-[18px] text-[#0f0f0f] font-[500]">
              Home
            </a>
          </li>
          <li>
            <a href="" className="text-[18px] text-[#0f0f0f] font-[500]">
              My Booking
            </a>
          </li>
          <li>
            <a href="" className="text-[18px] text-[#0f0f0f] font-[500]">
              Blogs
            </a>
          </li>
          <li>
            <a href="" className="text-[18px] text-[#0f0f0f] font-[500]">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
