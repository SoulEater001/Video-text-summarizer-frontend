"use client";

import dynamic from "next/dynamic";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import { useAuth } from "../../context/authContext";

// ✅ Load MediaUploader dynamically (client-only)
const MediaUploader = dynamic(() => import("../../Components/MediaUploader"), {
  ssr: false,
  loading: () => (
    <div className="text-center py-12 text-gray-600">Loading uploader...</div>
  ),
});

export default function DemoPage() {
  const { isLoggedIn, user } = useAuth();

  // ✅ Show loading UI until auth is hydrated
  if (isLoggedIn === null) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 text-slate-600">
        Loading...
      </div>
    );
  }

 const handleSaveTranscript = async (transcriptData) => {

    if (!isLoggedIn || !user?.token) {
      alert("❌ Please log in to save your transcript.");
      return;
    }

    try {
      const res = await fetch("http://localhost:8000/save-transcript", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify(transcriptData),
      });

      if (!res.ok) throw new Error("Failed to save");

      alert("✅ Transcript saved successfully!");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save transcript");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-slate-800">
      <Navbar />
      <main className="flex-grow px-4 py-16 max-w-3xl mx-auto">
        <MediaUploader onSave={handleSaveTranscript} />
      </main>
      <Footer />
    </div>
  );
}
