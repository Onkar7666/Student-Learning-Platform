import React, { useState } from "react";
import digitals from '../assets/Courses/DigitalB.jpg'
import webD from '../assets/Courses/WebD.jpg'
import Pro from '../assets/Courses/Pro.jpg'
import Farm from '../assets/Courses/FarmTech.jpg'
import python from '../assets/Courses/Pythond.jpg'
import CreativeGraph from '../assets/Courses/CreativeGraph.jpg'
import cloud from '../assets/Courses/CloudC.jpg'
import AgriCulture from '../assets/Courses/Agriculture.jpg'
import UiUx from '../assets/Courses/UiUx.jpg'
import  ML from '../assets/Courses/ML.jpg'
import  contentw from '../assets/Courses/ContentWriting.jpg'
import  blockCahin from '../assets/Courses/Blockc.jpg'
import  photo from '../assets/Courses/PhotoGraphy.jpg'
import  cyber from '../assets/Courses/CyberSec.jpg'
import AdvanceMarketing from '../assets/Courses/AdvanceMarketing.jpg'








const coursesData = [
  { id: 1, title: "Digital Marketing Basics", category: "Marketing", level: "Beginner", rating: 4.5, teacher: "John Smith", price: "$49", image: digitals, date: "2025-01-15" },
  { id: 2, title: "Web Designing with Figma", category: "WebDesigning", level: "Beginner", rating: 4.8, teacher: "Sarah Lee", price: "$79", image: webD, date: "2025-03-01" },
  { id: 3, title: "Programming in JavaScript", category: "Programming", level: "Beginner", rating: 4.6, teacher: "Michael Brown", price: "$59", image: Pro, date: "2025-02-10" },
  { id: 4, title: "Farming Technology", category: "Farming", level: "Beginner", rating: 4.2, teacher: "Emily White", price: "$39", image: Farm, date: "2025-01-20" },
  { id: 5, title: "Advanced Marketing", category: "Marketing", level: "Intermediate", rating: 4.7, teacher: "John Smith", price: "$69", image: AdvanceMarketing, date: "2025-04-01" },
  { id: 6, title: "Python for Data Science", category: "Programming", level: "Intermediate", rating: 4.9, teacher: "Sophia Johnson", price: "$89", image: python, date: "2025-05-10" },
  { id: 7, title: "Creative Graphic Design", category: "Design", level: "Beginner", rating: 4.4, teacher: "David Clark", price: "$55", image: CreativeGraph, date: "2025-02-25" },
  { id: 8, title: "Cloud Computing with AWS", category: "Cloud", level: "Advanced", rating: 4.8, teacher: "Olivia Martin", price: "$120", image: cloud, date: "2025-06-01" },
  { id: 9, title: "Modern Agriculture Practices", category: "Farming", level: "Intermediate", rating: 4.3, teacher: "Ethan Davis", price: "$45", image: AgriCulture, date: "2025-03-20" },
  { id: 10, title: "UI/UX Design Principles", category: "WebDesigning", level: "Intermediate", rating: 4.6, teacher: "Sophia Wilson", price: "$75", image: UiUx, date: "2025-04-15" },
  { id: 11, title: "Machine Learning Essentials", category: "AI", level: "Advanced", rating: 4.9, teacher: "Daniel Thompson", price: "$130", image: ML, date: "2025-07-05" },
  { id: 12, title: "Content Writing Masterclass", category: "Marketing", level: "Beginner", rating: 4.2, teacher: "Emma Taylor", price: "$40", image: contentw, date: "2025-02-18" },
  { id: 13, title: "Blockchain Development", category: "Programming", level: "Advanced", rating: 4.7, teacher: "James Anderson", price: "$110", image: blockCahin, date: "2025-06-20" },
  { id: 14, title: "Photography for Beginners", category: "CreativeArts", level: "Beginner", rating: 4.5, teacher: "Isabella Scott", price: "$50", image: photo, date: "2025-01-30" },
  { id: 15, title: "Cybersecurity Fundamentals", category: "ITSecurity", level: "Intermediate", rating: 4.8, teacher: "William Harris", price: "$95", image: cyber, date: "2025-05-22" }
];

export const Courses = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("New");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCourses, setFilteredCourses] = useState(coursesData);

  const categories = ["All", ...new Set(coursesData.map((course) => course.category))];

  // 🔎 Search
  const handleSearch = () => {
    const results = coursesData.filter((course) =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(results);
  };

  // 📌 Enroll
  const handleEnroll = (courseTitle) => {
    alert("⚠️ Please sign in first to enroll in a course.");
  };

  // 🔽 Category filter
  const categoryFiltered =
    selectedCategory === "All"
      ? filteredCourses
      : filteredCourses.filter((course) => course.category === selectedCategory);

  // 📅 Sorting
  const sortedCourses = [...categoryFiltered].sort((a, b) => {
    if (sortOrder === "New") {
      return new Date(b.date) - new Date(a.date);
    } else if (sortOrder === "Old") {
      return new Date(a.date) - new Date(b.date);
    }
    return 0;
  });

  return (
    <div className="h-screen overflow-y-auto p-6 mt-18">
      {/* Search Bar */}
      <div className="flex justify-center items-center">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 rounded-l-lg px-4 py-2 w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-r-lg transition duration-300"
        >
          Search
        </button>
      </div>

      {/* Category Filter */}
      <div className="text-center mb-3 mt-8">
        <ul className="flex flex-wrap justify-center gap-3">
          {categories.map((category, idx) => (
            <li key={idx}>
              <button
                className={`px-4 py-2 border rounded ${
                  selectedCategory === category ? "bg-blue-700 text-white" : "bg-white text-black"
                } shadow hover:shadow-md transition`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Sorting */}
      <div className="text-center mb-6 relative inline-block">
        <select
          className="bg-white text-gray-800 border border-gray-300 rounded-lg px-5 py-2.5 shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-gray-300 font-medium text-sm transition"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="New">New</option>
          <option value="Old">Old</option>
        </select>
      </div>

      {/* Course Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {sortedCourses.map((course) => (
          <div
            key={course.id}
            className="border p-4 rounded shadow hover:shadow-lg transition"
          >
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-32 object-cover rounded"
            />
            <h3 className="text-lg font-semibold mt-2">{course.title}</h3>
            <p className="text-gray-500">{course.teacher}</p>
            <p className="text-gray-700 mt-1">
              {course.category} | {course.level}
            </p>
            <p className="text-yellow-500 mt-1">Rating: {course.rating}</p>
            <p className="text-green-600 font-bold mt-2">{course.price}</p>
            <button
              onClick={() => handleEnroll(course.title)}
              className="bg-blue-700 hover:bg-blue-400 text-white font-semibold px-2 py-1 rounded-lg shadow-md transition duration-300 ml-40 mt-1"
            >
              Enroll Now...
            </button>
          </div>
        ))}
        {sortedCourses.length === 0 && (
          <p className="col-span-full text-center text-gray-500">
            No courses found
          </p>
        )}
      </div>
    </div>
  );
};
