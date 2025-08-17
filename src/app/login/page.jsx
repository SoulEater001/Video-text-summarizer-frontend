"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "../../context/authContext";
import Image from "next/image";
import { Toaster, toast } from "react-hot-toast";
import EnvelopeIcon from "../icons/EnvelopeIcon";
import LockClosedIcon from "../icons/LockClosedIcon";

const LoginPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo") || "/demo";

  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://127.0.0.1:8000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const contentType = res.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? await res.json()
        : { detail: await res.text() };

      if (!res.ok) {
        toast.error(`❌ Login failed: ${data.detail}`);
        return;
      }

      localStorage.setItem("token", data.access_token);
      login({ email, token: data.access_token });
      toast.success(`Logged in as ${email}`);
      setTimeout(() => {
        router.push(redirectTo);
      }, 500);
    } catch (error) {
      console.error(error);
      toast.error("❌ Error connecting to server.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-100 via-pink-50 to-purple-50">
      <Toaster />

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center w-full px-4 py-8">
        <div className="w-full max-w-sm bg-white rounded-xl shadow-lg p-6 sm:p-8 flex flex-col gap-y-6 transition-all duration-300">
          {/* Header */}
          <div className="text-center">
            <h2
              className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-700"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Welcome Back
            </h2>
            <p className="text-sm text-gray-600">
              New here?{" "}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  router.push("/create-account");
                }}
                className="font-semibold text-purple-600 hover:underline"
              >
                Create an account
              </a>
            </p>
          </div>

          {/* Login Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-400">
                <EnvelopeIcon className="w-5 h-5" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full pl-10 pr-3 py-2 rounded-md border text-sm border-slate-300 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-shadow duration-300"
              />
            </div>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-400">
                <LockClosedIcon className="w-5 h-5" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full pl-10 pr-3 py-2 rounded-md border text-sm border-slate-300 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-shadow duration-300"
              />
            </div>

            <div className="flex items-center justify-between text-sm text-slate-700">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="mr-2 h-4 w-4 text-purple-600"
                />
                Remember me
              </label>
              <a href="#" className="text-purple-600 hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="flex w-full justify-center items-center rounded-md bg-purple-600 py-2 text-sm font-semibold text-white hover:bg-purple-700 transition-transform duration-200 hover:scale-[1.02]"
            >
              Sign In
            </button>
          </form>

          {/* Social Login */}
          <div className="space-y-2 text-center">
            <div className="text-gray-500 text-sm">or continue with</div>
            <div className="flex justify-center gap-4">
              {["google", "github", "pinterest"].map((platform) => (
                <button
                  key={platform}
                  className="p-2 bg-gray-100 hover:scale-105 transition-transform rounded-full border border-gray-300"
                  title={platform.charAt(0).toUpperCase() + platform.slice(1)}
                >
                  <Image
                    src={`/icons/icons8-${platform}.svg`}
                    alt={platform}
                    width={24}
                    height={24}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-slate-800 text-slate-400 text-[11px] sm:text-[12px] text-center py-4">
        <p>
          &copy; {new Date().getFullYear()} Your Cosmic Creations. All rights
          reserved.
        </p>
        <p className="mt-1">
          Crafted with <span className="text-pink-400 text-[13px]">❤</span> by
          AI & Humans, across the Universe
        </p>
      </footer>
    </div>
  );
};

export default LoginPage;
