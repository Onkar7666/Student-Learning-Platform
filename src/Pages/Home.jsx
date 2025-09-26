import React from "react";
import "./homes.css";
import abouts from "../assets/Home/about-image.jpg";
import lows from "../assets/Home/lowGrpah.png";
import high from "../assets/Home/HighGraph.png";
import user from "../assets/Home/Ceo.png";
import Pross from "../assets/Home/programming.jpg";
import feature1 from "../assets/Home/feature-icon1.png";
import feature2 from "../assets/Home/feature-icon2.png";
import feature3 from "../assets/Home/feature-icon3.png";
import article1 from "../assets/Home/articles-01.jpg";
import article2 from "../assets/Home/articles-02.jpg";
import article3 from "../assets/Home/articles-03.jpg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBook } from '@fortawesome/free-solid-svg-icons';
import { faUser, faCalendar, faMessage } from '@fortawesome/free-regular-svg-icons'
import { FaUsers, FaVideo, FaThumbsUp, FaUserFriends } from "react-icons/fa";
     import { Typography } from "@material-tailwind/react";

export const Home = () => {
  return (
    <div className="h-screen overflow-y-auto">
      {/* About Section */}
      <div className="flex flex-col md:flex-row justify-between items-start px-4 sm:px-6 md:px-8 gap-8 mt-30">

        {/* Left Content */}
        <div className="w-full md:w-1/2 text-left">
          <h3 className="text-xl sm:text-2xl font-semibold text-[#076dcb]">
            About StudIQ
          </h3>
          <p className="text-base sm:text-lg font-medium mt-2">
            The Place Where You Can Achieve
          </p>
          <p className="text-gray-600 mt-4 text-sm sm:text-base">
            Welcome to StudIQ, where learning knows no bounds. Whether you're a
            student, professional, or lifelong learner.
          </p>

          {/* Mission Cards */}
          <div className="flex items-start gap-4 mt-5">
            <img src={lows} alt="mission" className="w-10 h-10 sm:w-12 sm:h-12 object-contain" />
            <div>
              <h1 className="text-lg sm:text-xl font-semibold">Our Mission</h1>
              <p className="text-gray-600 text-sm sm:text-base">
                Driven by a team of dedicated educators, technologists, and visionaries,
                we strive to create a supportive environment.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 mt-5">
            <img src={high} alt="vision" className="w-10 h-10 sm:w-12 sm:h-12 object-contain" />
            <div>
              <h1 className="text-lg sm:text-xl font-semibold">Our Vision</h1>
              <p className="text-gray-600 text-sm sm:text-base">
                A professional seeking to upskill, or a lifelong learner exploring new horizons,
                we're here to accompany you every step of the way.
              </p>
            </div>
          </div>

          <hr className="border-t-2 border-dotted border-gray-400 mt-5" />

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start mt-5">
            {/* Read More Button */}
            <button className="w-full sm:w-auto px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-300 mt-2">
              Read More
            </button>

            {/* CEO Button */}
            <button className="flex w-full sm:w-auto items-center gap-3 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-300">
              <img src={user} alt="user" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full" />
              <div className="text-left leading-tight">
                <span className="font-semibold text-sm sm:text-base">Onkar Kumbhar</span>
                <p className="text-xs sm:text-sm text-gray-600">CEO Company</p>
              </div>
            </button>
          </div>

        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 flex justify-center mt-6 md:mt-5">
          <img
            src={abouts}
            alt="about"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md rounded-lg shadow-lg object-cover"
          />
        </div>
      </div>

      <hr className="border-t-2 border-dotted border-gray-400 mt-5" />

      {/* New Div Section */}
      <div className="ok mt-10 p-10 bg-white text-center">
        <p className="mt-2 font-bold text-black" style={{ fontSize: "30px" }}>
          Explore 5,500 + Free Online Courses For Student
        </p>
        <p className="mt-2 text-black">
          Welcome to our diverse and dynamic course catalog. We’re dedicated to providing you with access to high-quality education
        </p>


        {/* card section */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-10 px-4">
          {/* Card 1 */}
          <div className="w-full sm:w-72 p-6 bg-white rounded-xl shadow-md text-left 
        hover:bg-blue-500 hover:text-white transition duration-300">
            <img src={feature1} alt="" className="w-12 h-12 mb-4" />
            <h3 className="text-lg font-bold mb-2">Language Learning</h3>
            <p>Courses teaching language such as English , Spanish, French , Mandarin etc</p>
          </div>

          {/* Card 2 */}
          <div className="w-full sm:w-64 p-6 bg-white rounded-xl shadow-md text-left 
        hover:bg-blue-500 hover:text-white transition duration-300">
            <img src={feature2} alt="" className="w-12 h-12 mb-4" />
            <h3 className="text-lg font-bold mb-2">Creative Arts & Design</h3>
            <p>Courses on graphic design , digital art , photography , video editing...</p>
          </div>

          {/* Card 3 */}
          <div className="w-full sm:w-64 p-6 bg-white rounded-xl shadow-md text-left 
        hover:bg-blue-500 hover:text-white transition duration-300">
            <img src={feature3} alt="" className="w-12 h-12 mb-4" />
            <h3 className="text-lg font-bold mb-2">Health & Fitness</h3>
            <p>Courses on nutrition , fitness training , yoga , meditation , wellness coaching...</p>
          </div>
        </div>

        <hr className="border-t-2 border-dotted border-gray-400 mt-5" />

        <div className="flex justify-center gap-16 mt-10 flex-wrap px-4">
          {/* Card 1 */}
          <div className="w-full sm:w-56 h-40 bg-white rounded-xl shadow-md flex flex-col justify-center items-center text-center">
            <div className="w-12 h-12 flex justify-center items-center bg-orange-100 rounded-full mb-3">
              <FaUsers className="text-orange-500 text-2xl animate-bounce" />
            </div>
            <h2 className="text-xl font-bold">1.4K</h2>
            <p className="text-gray-600 text-sm">Successfully Trained</p>
          </div>

          {/* Card 2 */}
          <div className="w-full sm:w-56 h-40 bg-blue-50 rounded-xl shadow-md flex flex-col justify-center items-center text-center">
            <div className="w-12 h-12 flex justify-center items-center bg-blue-100 rounded-full mb-3">
              <FaVideo className="text-blue-500 text-2xl animate-pulse" />
            </div>
            <h2 className="text-xl font-bold">2K</h2>
            <p className="text-gray-600 text-sm">Courses Completed</p>
          </div>

          {/* Card 3 */}
          <div className="w-full sm:w-56 h-40 bg-rose-50 rounded-xl shadow-md flex flex-col justify-center items-center text-center">
            <div className="w-12 h-12 flex justify-center items-center bg-rose-100 rounded-full mb-3">
              <FaThumbsUp className="text-orange-500 text-2xl animate-spin-slow" />
            </div>
            <h2 className="text-xl font-bold">2.5K</h2>
            <p className="text-gray-600 text-sm">Satisfaction Rate</p>
          </div>

          {/* Card 4 */}
          <div className="w-full sm:w-56 h-40 bg-blue-50 rounded-xl shadow-md flex flex-col justify-center items-center text-center">
            <div className="w-12 h-12 flex justify-center items-center bg-blue-100 rounded-full mb-3">
              <FaUserFriends className="text-blue-600 text-2xl animate-wiggle" />
            </div>
            <h2 className="text-xl font-bold">5K</h2>
            <p className="text-gray-600 text-sm">Students Community</p>
          </div>
        </div>

        <hr className="border-t-2 border-dotted border-gray-400 mt-5" />

        {/* section 3 */}

        <div className="flex flex-col md:flex-row justify-between items-start px-4 sm:px-6 md:px-8 gap-20 mt-13">

          {/* Left Content (shows first on mobile, right on desktop) */}
          <div className="order-1 md:order-2 w-full md:w-1/2 text-left mt-6">
            <h3 className="text-xl sm:text-2xl font-semibold text-[#076dcb]">
              <FontAwesomeIcon icon={faBook} style={{ color: "#74C0FC" }} /> Why Choose Us
            </h3>
            <p className="sm:text-lg font-lg mt-2" style={{ fontSize: "30px", font: "bold", fontWeight: "400px" }}>
              Our Commitment to Excellence, Learn, Grow & Success
            </p>
            <p className="text-gray-600 mt-4 text-sm sm:text-base">
              we are passionate about transforming lives through education. Founded with a vision to make learning accessible to all ,
              we believe in the power of knowledge to.
            </p>

            <hr className="border-t-2 border-dotted border-gray-400 mt-5" />

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 items-center sm:items-start mt-5">
              <hr className="border-t-2 border-dotted border-gray-400 mt-5" />

              <button className="w-full sm:w-auto px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-300 mt-2">
                Read More
              </button>
            </div>
          </div>

          {/* Right Image (shows second on mobile, left on desktop) */}
          <div className="order-2 md:order-1 w-full md:w-1/2 flex justify-center mt-6 md:mt-5">
            <img
              src={Pross}
              alt="about"
              className="w-full max-w-xs sm:max-w-sm md:max-w-md rounded-lg shadow-lg object-cover"
            />
          </div>
        </div>

        <hr className="border-t-2 border-dotted border-gray-400 mt-5" />

        {/* Section 4 */}
        <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-md mt-10">
          <h3 className="text-2xl sm:text-3xl font-semibold text-[#076dcb] flex items-center gap-2">
            <FontAwesomeIcon icon={faBook} style={{ color: "#74C0FC" }} />
            Articles
          </h3>
          <h2 className="text-xl sm:text-2xl font-medium text-gray-700 mt-2">
            Latest Articles
          </h2>
          <p className="text-gray-600 sm:text-lg mt-3 max-w-xl">
            Stay updated with our latest articles on technology, programming tips, and industry trends. Learn new skills and improve your knowledge every day.
          </p>

        </div>
        <hr className="border-t-2 border-dotted border-gray-400 mt-0" />
        {/* Section 5 */}
        <div className="flex flex-wrap justify-center items-start gap-6 mt-3 px-4">

          {/* Card 1 */}
          <div className="relative flex flex-col bg-white border border-gray-200 rounded-lg w-full sm:w-80 hover:shadow-md transition-shadow">
            <div className="relative h-56 m-2.5 overflow-hidden text-white rounded-md">
              <img
                src={article1}
                alt="online courses"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4">
              <button className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full mb-2">
                Online Course
              </button>
              <h6 className="mb-2 text-slate-800 text-xl font-semibold">
                Master Web Development
              </h6>

              <ul className="flex gap-4 text-gray-500 mb-2 flex-wrap">
                <li className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faUser} /> Onkar
                </li>
                <li className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faCalendar} /> 18-10-2025
                </li>
                <li className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faMessage} /> 12
                </li>
              </ul>

              <p className="text-slate-600 leading-normal font-light">
                Join our online course to learn full-stack web development with React, Node.js, and modern tools.
              </p>
            </div>

            <div className="px-4 pb-4 pt-0 mt-2">
              <button
                className="rounded-md bg-slate-800 py-2 px-4 text-sm text-white hover:bg-slate-700 transition-all"
                type="button"
              >
                Read More
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative flex flex-col bg-white border border-gray-200 rounded-lg w-full sm:w-80 hover:shadow-md transition-shadow">
            <div className="relative h-56 m-2.5 overflow-hidden text-white rounded-md">
              <img
                src={article2}
                alt="webinar"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4">
              <button className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full mb-2">
                Webinar
              </button>
              <h6 className="mb-2 text-slate-800 text-xl font-semibold">
                AI in Education
              </h6>

              <ul className="flex gap-4 text-gray-500 mb-2 flex-wrap">
                <li className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faUser} /> Onkar
                </li>
                <li className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faCalendar} /> 20-10-2025
                </li>
                <li className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faMessage} /> 5
                </li>
              </ul>

              <p className="text-slate-600 leading-normal font-light">
                Attend our live webinar to learn how AI is transforming the education sector and improving learning outcomes.
              </p>
            </div>

            <div className="px-4 pb-4 pt-0 mt-2">
              <button
                className="rounded-md bg-slate-800 py-2 px-4 text-sm text-white hover:bg-slate-700 transition-all"
                type="button"
              >
                Read More
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative flex flex-col bg-white border border-gray-200 rounded-lg w-full sm:w-80 hover:shadow-md transition-shadow">
            <div className="relative h-56 m-2.5 overflow-hidden text-white rounded-md">
              <img
                src={article3}
                alt="student projects"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4">
              <button className="text-sm bg-purple-100 text-purple-800 px-3 py-1 rounded-full mb-2">
                Student Project
              </button>
              <h6 className="mb-2 text-slate-800 text-xl font-semibold">
                Mobile App Development
              </h6>

              <ul className="flex gap-4 text-gray-500 mb-2 flex-wrap">
                <li className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faUser} /> Onkar
                </li>
                <li className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faCalendar} /> 22-10-2025
                </li>
                <li className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faMessage} /> 9
                </li>
              </ul>

              <p className="text-slate-600 leading-normal font-light">
                Explore student-led projects where learners build mobile applications using React Native and showcase their skills.
              </p>
            </div>

            <div className="px-4 pb-4 pt-0 mt-2">
              <button
                className="rounded-md bg-slate-800 py-2 px-4 text-sm text-white hover:bg-slate-700 transition-all"
                type="button"
              >
                Read More
              </button>
            </div>
          </div>

        </div>
        <hr className="border-t-2 border-dotted border-gray-400 mt-2" />

        {/* Section 7 footer */}

 
       





      </div>
    </div>
  );
};
