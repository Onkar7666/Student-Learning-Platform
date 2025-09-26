import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const SignIn = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [formData, setFormData] = useState({ email: "", password: "", name: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignIn) {
      // 👉 Sign In logic: validate user from sessionStorage
      const savedUser = JSON.parse(sessionStorage.getItem("newUser"));
      if (
        savedUser &&
        savedUser.email === formData.email &&
        savedUser.password === formData.password
      ) {
        sessionStorage.setItem("user", JSON.stringify(savedUser)); // store session
        navigate("/home"); // redirect
      } else {
        alert("Invalid credentials. Please try again or Sign Up.");
      }
    } else {
      // 👉 Sign Up logic: save new user
      sessionStorage.setItem("newUser", JSON.stringify(formData));
      alert("Account created! Please sign in.");
      setIsSignIn(true); // switch to Sign In
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 mt-20">
        {/* Toggle Buttons */}
        <div className="flex justify-between mb-6">
          <button
            onClick={() => setIsSignIn(true)}
            className={`w-1/2 py-2 rounded-l-lg font-semibold ${
              isSignIn ? "bg-[#006bca] text-white" : "bg-gray-200 text-gray-600"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setIsSignIn(false)}
            className={`w-1/2 py-2 rounded-r-lg font-semibold ${
              !isSignIn ? "bg-[#006bca] text-white" : "bg-gray-200 text-gray-600"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {isSignIn ? "Welcome Back!" : "Create an Account"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name for Sign Up only */}
          {!isSignIn && (
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required={!isSignIn}
                className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#006bca]"
                placeholder="Enter your name"
              />
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#006bca]"
              placeholder="Enter your email"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#006bca]"
              placeholder="Enter your password"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-2 mt-4 text-white bg-[#006bca] rounded-lg hover:bg-[#005bb0] transition duration-300"
          >
            {isSignIn ? "Sign In" : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
};
