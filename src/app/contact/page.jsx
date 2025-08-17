"use client";

import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import UserIcon from "../icons/UserIcon";
import EnvelopeIcon from "../icons/EnvelopeIcon";
import PencilSquareIcon from "../icons/pensil";
import SendIcon from "../icons/SendIcon";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("❌ All fields are required");
      return;
    }

    toast.success(" Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      {/* Toast Notification */}
      <Toaster position="top-center" reverseOrder={false} />

      {/* Contact Section */}
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-100 via-pink-100 to-sky-100 p-4 sm:p-6 lg:p-10 font-sans">
        <div className="w-full max-w-sm bg-white shadow-xl rounded-2xl p-6 border border-slate-200 transition-shadow duration-300 hover:shadow-2xl">
          <h1
            className="text-3xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-700"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Get in Touch
          </h1>

          <p className="text-center text-slate-600 mb-6 text-sm">
            We'd love to hear from you! Please fill out the form below.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <UserIcon />
                </div>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="block w-full bg-white border border-slate-300 text-sm text-slate-900 rounded-lg py-2.5 pl-10 pr-3 shadow-sm placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                  placeholder="Your Name"
                  required
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <EnvelopeIcon />
                </div>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full bg-white border border-slate-300 text-sm text-slate-900 rounded-lg py-2.5 pl-10 pr-3 shadow-sm placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                  placeholder="yourname@example.com"
                  required
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="flex items-center text-sm font-medium text-slate-700 mb-1.5"
              >
                <PencilSquareIcon />
                <span className="ml-1.5">Your Message</span>
              </label>
              <textarea
                name="message"
                id="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="block w-full bg-white border border-slate-300 text-sm text-slate-900 rounded-lg py-2.5 px-3.5 shadow-sm placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition resize-none"
                placeholder="Tell us how we can help..."
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-px focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-100 focus:ring-indigo-500"
            >
              <SendIcon className="w-5 h-5" />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full bg-slate-800 text-slate-400 text-[11px] sm:text-[12px] text-center py-6">
        <p>
          &copy; {new Date().getFullYear()} Your Cosmic Creations. All rights reserved.
        </p>
        <p className="mt-1">
          Crafted with <span className="text-pink-400 text-[13px]">❤</span> by AI & Humans, across the Universe
        </p>
      </footer>
    </>
  );
}
