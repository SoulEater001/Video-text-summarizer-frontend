// app/layout.js
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../Components/Navbar"; // Adjust path if needed
import { AuthProvider } from "../context/authContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// ✅ Leave only title and description here
export const metadata = {
  title: "LightScript - Audio to Text Transcriber",
  description:
    "Convert audio and video into clear, accurate transcripts instantly using our AI-powered transcription platform.",
};


export const viewport = {
  themeColor: "#4f46e5",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/*  AuthProvider wraps everything */}
        <AuthProvider>
          <Navbar />
          <main className="pt-16">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
