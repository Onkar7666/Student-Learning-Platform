import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faCircleUser, faXmark } from "@fortawesome/free-solid-svg-icons";

function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsActive(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav
        className={`nav w-full flex justify-between items-center px-[2%] lg:px-[12%] sm:px-[8%]
        h-[90px] fixed top-0 left-0 right-0 z-50 border border-[#045eb014] transition-all duration-500
        ${isActive ? "bg-white shadow-lg" : ""}`}
      >
        {/* Left Section */}
        <div className="nav-left flex items-center">
          {/* Logo */}
          <div className="nav-logo">
            <Link to="/">
              <h1 className="text-3xl font-semibold unbounded-font">
                Stud <span className="text-[#006dca] unbounded-font">IQ</span>
              </h1>
            </Link>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden xl:flex gap-8 items-center ms-20 nav-menu">
            {["Home", "About", "Courses", "Blog", "Contact"].map((item) => (
              <li key={item} className="relative px-4 py-1.5 group">
                <Link
                  to={`/${item.toLowerCase()}`}
                  className="font-semibold text-base relative z-10 group-hover:text-[#006dca] transition-colors duration-300"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>

        </div>

        {/* Right Section */}
        <div className="nav-right flex gap-2 items-center">
          {/* User Icon */}
          <div
            className="user text-xl min-h-[40px] min-w-[40px] bg-white hover:bg-[#006bca] hover:text-white 
            transition-colors duration-300 shadow-xl p-2 flex justify-center items-center rounded-full"
          >
            <Link to="/signin">
              <FontAwesomeIcon icon={faCircleUser} />
            </Link>
          </div>

          {/* Hamburger Menu */}
          <div
            className="open-sidebar min-h-[40px] min-w-[40px] text-xl bg-white hover:bg-[#006dca] 
            hover:text-white transition-colors duration-300 shadow-xl p-2 flex justify-center items-center 
            rounded-full xl:hidden cursor-pointer"
            onClick={() => setIsOpen(true)}
          >
            <FontAwesomeIcon icon={faBars} />
          </div>
        </div>
      </nav>

      {/* Sidebar */}
      <div className={`sidebar overflow-y-scroll ${isOpen ? "active" : ""}`}>
        {/* Sidebar Logo */}
        <div className="nav-logo">
          <Link to="/" onClick={() => setIsOpen(false)}>
            <h1 className="text-3xl font-semibold">
              Stud <span className="text-[#006dca]">LP</span>
            </h1>
          </Link>
        </div>

        {/* Sidebar Menu */}
        <ul className="flex gap-6 items-start flex-col pt-10 w-full">
          {["Home", "About", "Courses", "Blog", "Contact"].map((item) => (
            <li key={item} className="relative w-full">
              <Link
                to={`/${item.toLowerCase()}`}
                className="font-bold text-gray-700 hover:text-[#006dca] transition-colors duration-300
                chakrapetch-font text-md uppercase text-xl border-b border-gray-300 pb-2 block w-full"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>

        {/* Close Button */}
        <div
          className="close-btn absolute top-5 right-10 text-2xl xl:text-3xl cursor-pointer"
          onClick={() => setIsOpen(false)}
        >
          <FontAwesomeIcon icon={faXmark} />
        </div>
      </div>
    </>
  );
}

export default Nav;
