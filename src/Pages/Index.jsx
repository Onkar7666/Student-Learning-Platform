import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import heroBg from "../assets/Images/hero-bg.png";
import cloudShape from "../assets/Images/cloud-shap-img1.png";
import element1 from "../assets/Images/element-01.png";
import element2 from "../assets/Images/element-02.png";
import element3 from "../assets/Images/element-03.png";
import element4 from "../assets/Images/element-04.png";
import element5 from "../assets/Images/element-05.png";
import element6 from "../assets/Images/element-06.png";

 



function Index() {
  return (
    <>
    <div
      className="hero flex justify-center items-center px-[2%] lg:px-[12%] sm:px-[8%] py-[50px] lg:py-[90px] h-screen relative"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center center",
        backgroundSize: "cover",
      }}
    >
      <div
        className="absolute bottom-0 left-0 w-full h-[350px]"
        style={{
          backgroundImage: `url(${cloudShape})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center bottom",
          backgroundSize: "cover",
        }}
      ></div>

      <div className="hero-content text-center mx-auto w-full flex flex-col items-center relative z-10">

        <span className="text-[#222e48] font-semibold chakrapetch-font flex items-center gap-2 mb-4">
          <i className="bi bi-book text-[#076dcb]"></i>
          Your Future, Achieve Success
        </span>

        <h2 className="text-[#222e48] text-3xl sm:text-5xl lg:text-7xl leading-tight lg:leading-[5rem] font-bold sora-font py-4 w-full xl:w-[75%] mb-6">
          Find Your{" "}
          <span className="text-[#18a54a]">Ideal Course, Build </span>
          <span className="text-[#e58209]">Skills</span>
        </h2>

        <p className="text-[#576070] w-full lg:w-[60%] pb-6 text-sm sm:text-md mb-8">
          We are dedicated to nurturing young minds, empowering them with knowledge, skills, and confidence to excel.
        </p>

        <div className="flex gap-4 flex-wrap justify-center">
          <button
            className="bg-[#076dcb] hover:bg-black text-white px-6 py-3 rounded-full text-sm sm:text-md font-medium cursor-pointer transition-colors duration-300 flex items-center gap-2"
            type="button"
          >
            Get Started Today
            <i className="bi bi-arrow-up-right"></i>
          </button>

          <button
            className="text-[#076dcb] border border-[#076dcb] hover:bg-[#076dcb] hover:text-white px-6 py-3 rounded-full text-sm sm:text-md font-medium cursor-pointer transition-colors duration-300 flex items-center gap-2"
            type="button"
          >
            Find Courses
            <i className="bi bi-arrow-up-right"></i>
          </button>
        </div>
      </div>

      <img src={element1} alt="shape1" className="element1 hero-shap1 absolute left-80 top-30 object-contain hidden md:block" />
      <img src={element2} alt="shape2" className="element2 hero-shap2 absolute left-260 top-80 h-25 object-contain hidden md:block" />
      <img src={element3} alt="shape3" className="element1 hero-shap3 absolute left-300 right-96 bottom-10 top-40 object-contain hidden md:block" />
      <img src={element4} alt="shape4" className="element2 hero-shap4 absolute left-29 right-40 bottom-50 top-90 h-25 object-contain hidden md:block" />
      <img src={element5} alt="shape5" className="element1 hero-shap5 absolute left-260 right-30 top-30 w-[20px] h-[20px] object-contain hidden md:block" />
      <img src={element5} alt="shape6" className="element2 hero-shap6 absolute left-30 right-30 top-70 w-[25px] h-[25px] object-contain hidden md:block" />
      <img src={element6} alt="shape7" className="element1 hero-shap7 absolute right-50 top-60 w-[25px] object-contain hidden lg:flex" />
    </div>
    </>
  );
}

export default Index;
