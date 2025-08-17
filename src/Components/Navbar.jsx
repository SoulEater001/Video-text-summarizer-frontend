"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useAuth } from "../context/authContext";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const { isLoggedIn, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 shadow transition-colors duration-300 ${
        isScrolled
          ? "bg-gradient-to-r from-purple-800 via-purple-900 to-black"
          : "bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 py-4" aria-label="Top">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <span className="sr-only">LightScript</span>
            <svg
              className="h-8 w-8 text-white"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {[28, 20, 16, 8, 16, 20, 28].map((y, i) => (
                <rect
                  key={i}
                  x={4 + i * 8}
                  y={y}
                  width="4"
                  height={64 - 2 * y}
                  rx="1"
                  fill="currentColor"
                />
              ))}
            </svg>
            <span className="ml-2 text-2xl font-bold text-white">LightScript</span>
          </Link>

          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            {navigation.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-base font-medium text-white hover:text-purple-200 ${
                  pathname === link.href ? "underline underline-offset-4" : ""
                }`}
              >
                {link.name}
              </Link>
            ))}

            {isLoggedIn && (
              <Link
                href="/my-transcripts"
                className={`text-base font-medium text-white hover:text-purple-200 ${
                  pathname === "/my-transcripts" ? "underline underline-offset-4" : ""
                }`}
              >
                My Transcripts
              </Link>
            )}

            {!isLoggedIn ? (
              <Link
                href="/login"
                className="text-base font-medium text-white hover:text-purple-200"
              >
                Login
              </Link>
            ) : (
              <button
                onClick={() => {
                  logout();
                  router.push("/");
                }}
                className="text-base font-medium text-white hover:text-purple-300"
              >
                Logout
              </button>
            )}
          </div>

          <div className="lg:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2.5 text-white"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 z-40 bg-black bg-opacity-50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-50 w-full max-w-sm overflow-y-auto bg-white px-6 py-6 shadow-lg ring-1 ring-gray-900/10">
            <div className="flex items-center justify-between">
              <Link
                href="/"
                className="-m-1.5 p-1.5"
                onClick={() => setMobileMenuOpen(false)}
              >
                <svg className="h-8 w-8 text-purple-700" viewBox="0 0 64 64" fill="none">
                  {[28, 20, 16, 8, 16, 20, 28].map((y, i) => (
                    <rect
                      key={i}
                      x={4 + i * 8}
                      y={y}
                      width="4"
                      height={64 - 2 * y}
                      rx="1"
                      fill="currentColor"
                    />
                  ))}
                </svg>
                <span className="text-xl font-bold text-purple-700">LightScript</span>
              </Link>
              <button
                type="button"
                className="rounded-md p-2.5 text-purple-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-2">
              {navigation.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-lg px-3 py-2 text-base font-semibold text-gray-900 hover:bg-purple-100 ${
                    pathname === link.href ? "bg-purple-100" : ""
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {isLoggedIn && (
                <Link
                  href="/my-transcripts"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-lg px-3 py-2 text-base font-semibold text-gray-900 hover:bg-purple-100 ${
                    pathname === "/my-transcripts" ? "bg-purple-100" : ""
                  }`}
                >
                  My Transcripts
                </Link>
              )}

              {!isLoggedIn ? (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-base font-semibold text-gray-900 hover:bg-purple-100"
                >
                  Login
                </Link>
              ) : (
                <button
                  onClick={() => {
                    logout();
                    router.push("/");
                  }}
                  className="block w-full text-left px-3 py-2 text-base font-semibold text-white bg-purple-700 rounded-lg hover:bg-purple-800"
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
