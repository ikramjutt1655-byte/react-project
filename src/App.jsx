import React, { useState } from "react";
import "./App.css";
export default function Signup() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    month: "",
    day: "",
    year: "",
    gender: "", 
    email: "",
    password: "",
  });

  const [allUsers, setAllUsers] = useState([]);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    for (let key in form) {
      if (form[key] === "") {
        setError("⚠ Please fill all fields before submitting.");
        return;
      }
    }

    setError("");
    setAllUsers([...allUsers, form]);
    setForm({
      firstName: "",
      lastName: "",
      month: "",
      day: "",
      year: "",
      gender: "",
      email: "",
      password: "",
    });
  };

  return (
    <div className=" bg-gray-100 py-8 px-4 flex flex-col items-center ">
      <div className="flex flex-col items-center bg-white rounded-lg shadow-lg p-6">
        {/* Header */}
        <h1 className="text-4xl font-bold text-blue-600 text-center mb-2">
          facebook
        </h1>
        <h2 className="text-2xl font-semibold text-gray-800 text-center mb-1">
          Create a new account
        </h2>
        <p className="text-gray-500 text-center mb-6">
          It's quick and easy
        </p>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <div className="space-y-4">
          {/* First + Last Name */}
          <div className="flex gap-2">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={form.firstName}
              onChange={handleChange}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={form.lastName}
              onChange={handleChange}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Birthday */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Birthday
            </label>
            <div className="flex gap-2">
              <select
                name="month"
                value={form.month}
                onChange={handleChange}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Month</option>
                <option>Jan</option>
                <option>Feb</option>
                <option>Mar</option>
                <option>Apr</option>
                <option>May</option>
                <option>Jun</option>
                <option>Jul</option>
                <option>Aug</option>
                <option>Sep</option>
                <option>Oct</option>
                <option>Nov</option>
                <option>Dec</option>
              </select>

              <select
                name="day"
                value={form.day}
                onChange={handleChange}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Day</option>
                {[...Array(31)].map((_, i) => (
                  <option key={i + 1}>{i + 1}</option>
                ))}
              </select>

              <select
                name="year"
                value={form.year}
                onChange={handleChange}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Year</option>
                {[...Array(100)].map((_, i) => (
                  <option key={2025 - i}>{2025 - i}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Gender
            </label>
            <div className="flex gap-4">
              <label className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={form.gender === "Male"}
                  onChange={handleChange}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span>Male</span>
              </label>

              <label className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={form.gender === "Female"}
                  onChange={handleChange}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span>Female</span>
              </label>

              <label className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="gender"
                  value="Other"
                  checked={form.gender === "Other"}
                  onChange={handleChange}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span>Other</span>
              </label>
            </div>
          </div>

          {/* Email */}
          <input
            type="text"
            name="email"
            placeholder="Mobile number or email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="New password"
            value={form.password}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="bg-green-700 text-green w-full my-2 p-2">
            Sign Up
          </button>
        </div>

        {/* Display All Users */}
        {allUsers.length > 0 && (
          <div className="mt-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex justify-between">
              All Submitted Users ({allUsers.length})
            </h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {allUsers.map((u, index) => (
                <div
                  key={index}
                  className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <p className="text-gray-800">
                    <span className="font-semibold">Name:</span> {u.firstName} {u.lastName}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-semibold">Birthday:</span> {u.day}/{u.month}/{u.year}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-semibold">Gender:</span> {u.gender}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-semibold">Email:</span> {u.email}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}