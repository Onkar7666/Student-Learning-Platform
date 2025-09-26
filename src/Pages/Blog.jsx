import React from 'react'
import market from '../assets/Course/marketing.jpg'
import web from '../assets/Course/WebDesign.jpg'
import prosm from "../assets/Course/Programming.jpg"; 
import farms from "../assets/Course/Farming.jpg"; 
import health from "../assets/Course/Health.jpg"; 
import finances from "../assets/Course/Finance.jpg";
import educations from "../assets/Course/Education.jpg";
import travels from "../assets/Course/Travel.jpg"; 


const blogData = [
  {
    id: 1,
    title: "Marketing",
    description: "Explore blogs related to marketing strategies, digital campaigns, and branding.",
    image: market,
    color: "text-blue-600"
  },
  {
    id: 2,
    title: "Web Designing",
    description: "Learn about UI/UX design, responsive layouts, and creative website designs.",
    image: web,
    color: "text-green-600"
  },
  {
    id: 3,
    title: "Programming",
    description: "Read blogs on coding tutorials, software development, and programming tips.",
    image: prosm,
    color: "text-purple-600"
  },
  {
    id: 4,
    title: "Farming",
    description: "Discover blogs about modern farming techniques, agri-business, and jobs in agriculture.",
    image: farms,
    color: "text-orange-600"
  },
  {
    id: 5,
    title: "Health & Fitness",
    description: "Tips on workouts, healthy eating, and maintaining a balanced lifestyle.",
    image: health,
    color: "text-red-500"
  },
  {
    id: 6,
    title: "Finance",
    description: "Insights into personal finance, investments, and saving strategies.",
    image: finances,
    color: "text-yellow-600"
  },
  {
    id: 7,
    title: "Education",
    description: "Learn about new teaching methods, online learning, and skill development.",
    image: educations,
    color: "text-indigo-600"
  },
  {
    id: 8,
    title: "Travel",
    description: "Explore travel guides, tips, and experiences from around the world.",
    image: travels,
    color: "text-pink-600"
  },
  
 
];


export const Blog = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8 h-screen overflow-y-auto">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 mt-17">
        Blogs
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogData.map((blog) => (
          <div
            key={blog.id}
            className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition"
          >
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-55 object-cover"
            />
            <div className="p-6">
              <h2 className={`text-xl font-semibold mb-2 ${blog.color}`}>
                {blog.title}
              </h2>
              <p className="text-gray-600 text-sm mb-4">{blog.description}</p>
              <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition text-sm">
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
