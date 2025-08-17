"use client";

import React, { useState } from "react";
import axios from "axios";
import UserIcon from "../icons/UserIcon";
import EnvelopeIcon from "../icons/EnvelopeIcon";
import LockClosedIcon from "../icons/LockClosedIcon";

const CreateAccountPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/create-account",
        formData
      );
      setMessage("✅ Account created successfully!");
      setFormData({ name: "", email: "", password: "" });
    } catch (error) {
      setMessage(
        error.response?.data?.message || "❌ Failed to create account."
      );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-purple-50 dark:from-[#1a1a2e] dark:via-[#16213e] dark:to-[#0f3460] transition-colors duration-500">
      <main className="flex-grow flex items-center justify-center px-4">
        <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md  dark:bg-slate-800">
          <h2
            className="text-3xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-700 dark:from-purple-300 dark:to-pink-300"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Create New Account
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Name Input */}
            <div className="relative">
              <span className="absolute left-3 top-3 text-gray-400">
                <UserIcon className="w-5 h-5" />
              </span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              />
            </div>

            {/* Email Input */}
            <div className="relative">
              <span className="absolute left-3 top-3 text-gray-400">
                <EnvelopeIcon className="w-5 h-5" />
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              />
            </div>

            {/* Password Input */}
            <div className="relative">
              <span className="absolute left-3 top-3 text-gray-400">
                <LockClosedIcon className="w-5 h-5" />
              </span>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700 transition"
            >
              Sign Up
            </button>
          </form>

          {message && (
            <p className="mt-4 text-center text-sm text-gray-700 dark:text-gray-300">
              {message}
            </p>
          )}
        </div>
      </main>

      <footer className="py-6 text-center bg-slate-800 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center items-center mb-2">
            <svg
              className="h-5 w-5 text-indigo-400 mr-1"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-base font-medium text-slate-200">
              LightScript Technologies
            </span>
          </div>
          <p>&copy; {new Date().getFullYear()} LightScript Technologies. All rights reserved.</p>
          <p className="text-[10px] mt-1 max-w-md mx-auto">
            Discover the power of clarity with LightScript. Your partner in intelligent audio transcription.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default CreateAccountPage;
