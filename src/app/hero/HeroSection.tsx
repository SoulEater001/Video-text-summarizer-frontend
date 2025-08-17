"use client";

import React from "react";
import { Typewriter } from "react-simple-typewriter";

// Icons
const SparklesIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3v2.25M6.364 6.364l1.591 1.591M3 12h2.25M6.364 17.636l1.591-1.591M12 18.75V21M17.636 17.636l-1.591-1.591M18.75 12H21M17.636 6.364l-1.591 1.591M12 8.25a3.75 3.75 0 100 7.5 3.75 3.75 0 000-7.5z"
    />
  </svg>
);

const ArrowRightIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
    />
  </svg>
);

// Button
const Button: React.FC<{
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
}> = ({ children, onClick, className }) => (
  <button
    onClick={onClick}
    className={`flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 text-white font-semibold rounded-xl shadow-lg hover:scale-105 transition-transform duration-300 ${className}`}
  >
    {children}
  </button>
);

// Hero Section
interface HeroSectionProps {
  onStartTranscribing: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onStartTranscribing }) => {
  const scrollToUpload = () => {
    const section = document.getElementById("upload-section");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section className="relative text-center py-32 px-4 sm:px-8 bg-gray-900 text-white overflow-hidden z-10">
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover opacity-10 z-[-1]"
        >
          <source src="/bg-video.mp4" type="video/mp4" />
        </video>

        {/* Floating Blobs */}
        <div className="absolute w-[600px] h-[600px] bg-purple-700 opacity-30 blur-[160px] rounded-full left-[-200px] top-[-100px] animate-aurora -z-10" />
        <div className="absolute w-[400px] h-[400px] bg-pink-500 opacity-20 blur-[120px] rounded-full right-[-150px] top-[150px] animate-aurora delay-1000 -z-10" />

        {/* Main Content */}
        <SparklesIcon className="h-20 w-20 text-fuchsia-400 mx-auto mb-8 animate-pulse drop-shadow-glow" />
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 animate-gradient-text">
            <Typewriter
              words={["Transcribe", "Navigate", "Search", "Understand"]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={50}
              deleteSpeed={70}
              delaySpeed={2000}
            />
          </span>{" "}
          Audio Instantly
        </h1>
        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-12">
          Turn audio and video into actionable insights using our powerful,
          fast, and easy-to-use platform.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Button
            onClick={onStartTranscribing}
            className="text-lg px-8 py-4 group"
          >
            Start Now
            <ArrowRightIcon className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
          <button
            onClick={scrollToUpload}
            className="text-white border border-fuchsia-400 px-6 py-3 rounded-xl hover:bg-fuchsia-600 hover:text-white transition-all duration-300"
          >
            Try a Demo ↓
          </button>
        </div>
      </section>

      {/* Global Animations */}
      <style jsx global>{`
        .animate-gradient-text {
          background-size: 300% 300%;
          animation: gradientMove 4s ease infinite;
        }

        @keyframes gradientMove {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        .shine-effect {
          background-image: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.1) 0%,
            rgba(255, 255, 255, 0.3) 50%,
            rgba(255, 255, 255, 0.1) 100%
          );
          background-size: 200% auto;
          animation: shine 2.5s linear infinite;
        }

        @keyframes shine {
          to {
            background-position: 200% center;
          }
        }

        .animate-aurora {
          animation: aurora 10s ease-in-out infinite alternate;
        }

        @keyframes aurora {
          0% {
            transform: translateY(0%) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-5%) scale(1.1);
            opacity: 0.6;
          }
          100% {
            transform: translateY(0%) scale(1);
            opacity: 0.3;
          }
        }

        .drop-shadow-glow {
          filter: drop-shadow(0 0 12px #a855f7); /* Tailwind purple-500 */
        }
      `}</style>
    </>
  );
};

export default HeroSection;

