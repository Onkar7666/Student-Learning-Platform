import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faBook, faStar } from '@fortawesome/free-solid-svg-icons';
import feature1 from '../assets/Home/features-icon1.png';
import feature2 from '../assets/Home/features-icon2.png';
import feature3 from '../assets/Home/features-icon3.png';
import Pross from '../assets/Home/blog.jpg';
import { FaVideo, FaUser, FaClock, FaCertificate } from "react-icons/fa";
import userImg1 from "../assets/Home/testi-img1.png";
import userImg2 from "../assets/Home/testi-img2.png"; // ✅ added missing second image

import './aboutss.css';

export const About = () => {
  const features = [
    {
      icon: <FaVideo />,
      title: "50,000 online courses",
      desc: "Enjoy a variety of fresh topics",
      anim: "icon-wiggle",
    },
    {
      icon: <FaUser />,
      title: "Expert Instructors",
      desc: "Find the right instructor for you",
      anim: "icon-zoom",
    },
    {
      icon: <FaClock />,
      title: "Lifetime access",
      desc: "Learn on your schedule",
      anim: "icon-wiggle",
    },
    {
      icon: <FaCertificate />,
      title: "Get Certificate",
      desc: "When courses complete",
      anim: "icon-zoom",
    },
  ];

  return (
    <div className="h-screen overflow-y-auto">
      {/* Section 1 */}
     
      {/* Section 2 */}
      <div className="px-4 sm:px-8 py-10 text-center mt-19">
        <p className="mt-2 font-bold text-black text-xl sm:text-2xl md:text-3xl">
          Build Better Growth Skills, Faster. Ignite Your Learning Journey
        </p>
        <p className="mt-2 text-black max-w-2xl mx-auto text-sm sm:text-base">
          Explore new skills, deepen existing passions, and get lost in creativity. What you find just might... <br />
          <a href="#" className="text-blue-600 underline">Read More...</a>
        </p>

        {/* Card Section */}
        <div className="flex flex-col sm:flex-row justify-center items-stretch gap-6 mt-10">
          <div className="w-full sm:w-72 p-6 bg-white rounded-xl shadow-md text-center hover:bg-blue-500 hover:text-white transition duration-300">
            <img src={feature1} alt="Language Learning" className="w-12 h-12 mb-4 mx-auto" />
            <h3 className="text-lg font-bold mb-2">Learn the latest skills</h3>
            <p className="text-sm sm:text-base">
              Quality education shouldn't break the bank. We offer competitive pricing and flexible payments.
            </p>
          </div>

          <div className="w-full sm:w-64 p-6 bg-white rounded-xl shadow-md text-center hover:bg-blue-500 hover:text-white transition duration-300">
            <img src={feature2} alt="Creative Arts & Design" className="w-12 h-12 mb-4 mx-auto" />
            <h3 className="text-lg font-bold mb-2">Get ready for a career</h3>
            <p className="text-sm sm:text-base">
              Engage in dynamic and interactive learning experiences. Our courses are designed for real impact.
            </p>
          </div>

          <div className="w-full sm:w-64 p-6 bg-white rounded-xl shadow-md text-center hover:bg-blue-500 hover:text-white transition duration-300">
            <img src={feature3} alt="Health & Fitness" className="w-12 h-12 mb-4 mx-auto" />
            <h3 className="text-lg font-bold mb-2">Earn a Certificate</h3>
            <p className="text-sm sm:text-base">
              Join a vibrant and supportive learning community. Connect with fellow learners worldwide.
            </p>
          </div>
        </div>
      </div>

      <hr className="border-t-2 border-dotted border-gray-400 mt-0" />

      {/* Features Section */}
      <div className="bg-blue-600 py-10">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {features.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-white">
              <span
                className={`text-4xl mb-3 transition-all duration-500 hover:text-yellow-300 ${item.anim}`}
              >
                {item.icon}
              </span>
              <h3 className="font-semibold mt-1">{item.title}</h3>
              <p className="text-sm opacity-90">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-t-2 border-dotted border-gray-400 mt-5" />

      {/* Section 3 */}
      <div className="flex flex-col md:flex-row justify-between items-start px-4 sm:px-6 md:px-8 gap-12 mt-9">
        <div className="order-1 md:order-2 w-full md:w-1/2 text-left mt-6">
          <h3 className="text-xl sm:text-2xl font-semibold text-[#076dcb] flex items-center gap-2">
            <FontAwesomeIcon icon={faBook} className="text-blue-400" /> Why Choose Us
          </h3>
          <p className="mt-2 text-gray-800" style={{ fontSize: "28px", fontWeight: "bold" }}>
            Over 16 Years in Distant learning for skill Development
          </p>
          <p className="text-gray-600 mt-4 text-sm sm:text-base">
            We are passionate about transforming lives through education. Founded with a vision to make learning accessible to all, we believe in the power of knowledge to...
          </p>

          <hr className="border-t-2 border-dotted border-gray-400 mt-5" />

          <div className="flex flex-col sm:flex-row gap-3 items-center sm:items-start mt-5">
            <button className="w-full sm:w-auto px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-300">
              Read More
            </button>
          </div>
        </div>

        <div className="order-2 md:order-1 w-full md:w-1/2 flex justify-center mt-6 md:mt-0">
          <img
            src={Pross}
            alt="about"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md rounded-lg shadow-lg object-cover"
          />
        </div>
      </div>

      <hr className="border-t-2 border-dotted border-gray-400 mt-5" />

      {/* Section 4 - Testimonials */}
      <div className="px-6 py-10 flex flex-col items-center text-center">
        <h3 className="text-xl sm:text-2xl font-semibold text-[#076dcb] flex items-center gap-2">
          <FontAwesomeIcon icon={faBook} className="text-blue-400" /> Student Testimonials
        </h3>
        <p
          className="mt-2 text-gray-800 max-w-2xl"
          style={{ fontSize: "22px", fontWeight: "bold" }}
        >
          Our student success stories speak volumes. Here are just a few
          testimonials from our satisfied learners.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 w-full sm:w-3/4 md:w-5/6">
          {/* Testimonial 1 */}
          <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col gap-4">
            <div className="flex flex-col items-center">
              <div className="flex text-yellow-400 mb-2">
                {[...Array(5)].map((_, i) => (
                  <FontAwesomeIcon key={i} icon={faStar} />
                ))}
              </div>
              <p className="text-gray-600 text-sm sm:text-base italic">
                "StudIQ helped me unlock my potential! The courses were clear,
                interactive, and the instructors were amazing."
              </p>
            </div>
            <hr className="border-t border-gray-300" />
            <div className="flex items-center gap-4 justify-center">
              <img
                src={userImg1}
                alt="student"
                className="w-14 h-14 rounded-full object-cover shadow-md"
              />
              <div className="text-left">
                <h4 className="font-bold text-gray-900">Rahul Sharma</h4>
                <p className="text-gray-500 text-sm">Software Engineer</p>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col gap-4">
            <div className="flex flex-col items-center">
              <div className="flex text-yellow-400 mb-2">
                {[...Array(4)].map((_, i) => (
                  <FontAwesomeIcon key={i} icon={faStar} />
                ))}
                <FontAwesomeIcon icon={faStar} className="text-gray-300" />
              </div>
              <p className="text-gray-600 text-sm sm:text-base italic">
                "The platform is user-friendly and the lifetime access feature
                ensures I can keep learning anytime I want!"
              </p>
            </div>
            <hr className="border-t border-gray-300" />
            <div className="flex items-center gap-4 justify-center">
              <img
                src={userImg2}
                alt="student"
                className="w-14 h-14 rounded-full object-cover shadow-md"
              />
              <div className="text-left">
                <h4 className="font-bold text-gray-900">Sneha Patel</h4>
                <p className="text-gray-500 text-sm">UI/UX Designer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
