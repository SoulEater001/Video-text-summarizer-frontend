'use client';

import dynamic from 'next/dynamic';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import HeroSection from '../Components/HeroSection'; // ✅ Import Hero

const metadata = {
  title: "LightScript - Video to Text Summaries",
  description: "Upload videos and get concise text summaries instantly",
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <HeroSection onStartTranscribing={() => {
          const section = document.getElementById("upload-section");
          section?.scrollIntoView({ behavior: "smooth" });
        }} />
      </main>
      <Footer />
    </div>
  );
}
