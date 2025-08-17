"use client";

import React, { useState, FormEvent } from "react";
import { useRouter } from 'next/navigation';
const LockClosedIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z"
      clipRule="evenodd"
    />
  </svg>
);

const LoginPage: React.FC = () => {
  const router = useRouter();


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log({ email, password, rememberMe });
    alert(`Simulating login for: ${email}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Main login card section */}
      <main className="flex-grow flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-white rounded-xl shadow-lg p-6 space-y-4 sm:p-6 transition-all duration-500 mt-12 mb-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-800">Welcome Back</h2>
            <p className="mt-1 text-sm text-slate-600">
              New here?{" "}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  router.push('/create-account');
                }}
                className="font-semibold text-purple-600 hover:text-purple-500 hover:underline"
              >
                Create an account
              </a>
            </p>
          </div>

          <form className="space-y-3" onSubmit={handleSubmit}>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <input
              id="password"
              name="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <div className="flex items-center justify-between text-sm text-slate-700">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="mr-2 h-4 w-4 border-slate-300 text-purple-600 focus:ring-purple-500"
                />
                Remember me
              </label>
              <a href="#" className="text-purple-600 hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="relative flex w-full justify-center items-center rounded-md bg-purple-600 py-2 text-sm font-semibold text-white hover:bg-purple-700 transition"
            >
              <span className="absolute left-3">
                <LockClosedIcon className="h-5 w-5 text-purple-300" />
              </span>
              Sign In
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-2 text-slate-500">
                or continue with
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <button className="flex w-full items-center justify-center border rounded-md py-2 text-sm hover:shadow">
              <svg
                className="h-5 w-5 mr-2 text-red-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12C5,7.9 8.2,4.73 12.19,4.73C14.03,4.73 15.69,5.36 16.95,6.57L19.05,4.8C17.19,3.12 14.94,2 12.19,2C6.92,2 2.73,6.23 2.73,11.5C2.73,16.77 6.92,21 12.19,21C17.65,21 21.61,17.36 21.61,11.95C21.61,11.58 21.35,11.1 21.35,11.1Z" />
              </svg>
              Sign in with Google
            </button>

            <button className="flex w-full items-center justify-center border rounded-md py-2 text-sm hover:shadow">
              <svg
                className="h-5 w-5 mr-2 text-gray-800"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12,2A10,10,0,0,0,2,12C2,16.42,4.87,20.17,8.84,21.5C9.34,21.58,9.5,21.27,9.5,21V19.21C6.73,19.91,6.14,17.97,6.14,17.97C5.68,16.81,5.03,16.5,5.03,16.5C4.12,15.88,5.1,15.9,5.1,15.9C6.1,15.97,6.63,16.93,6.63,16.93C7.5,18.45,8.97,18,9.54,17.76C9.63,17.11,9.89,16.67,10.17,16.42C7.95,16.17,5.62,15.31,5.62,11.5C5.62,10.39,6,9.5,6.65,8.79C6.55,8.54,6.2,7.5,6.75,6.15C6.75,6.15,7.59,5.88,9.5,7.17C10.29,6.95,11.15,6.84,12,6.84C12.85,6.84,13.71,6.95,14.5,7.17C16.41,5.88,17.25,6.15,17.25,6.15C17.8,7.5,17.45,8.54,17.35,8.79C18,9.5,18.38,10.39,18.38,11.5C18.38,15.32,16.04,16.16,13.81,16.41C14.16,16.72,14.5,17.33,14.5,18.26V21C14.5,21.27,14.66,21.59,15.17,21.5C19.14,20.16,22,16.42,22,12A10,10,0,0,0,12,2Z" />
              </svg>
              Sign in with GitHub
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 sm:py-8 text-center bg-slate-800 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
          <p>
            &copy; {new Date().getFullYear()} LightScript Technologies. All
            rights reserved.
          </p>
          <p className="text-[10px] mt-1 max-w-md mx-auto">
            Discover the power of clarity with LightScript. Your partner in
            intelligent video summarization and content understanding.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LoginPage;
