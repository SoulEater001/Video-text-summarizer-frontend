"use client";

import { useEffect, useState } from "react";
import {
  ArrowDownTrayIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/solid";

export default function MyTranscripts() {
  const [transcripts, setTranscripts] = useState([]);
  const [error, setError] = useState("");

  const formatTime = (seconds) => {
    if (typeof seconds !== "number" || isNaN(seconds)) return "--:--:--";
    return new Date(seconds * 1000).toISOString().substr(11, 8);
  };

  const downloadTranscript = (filename, lines) => {
    const content = lines
      .map((l) => `[${formatTime(l.start)} - ${formatTime(l.end)}] ${l.text}`)
      .join("\n");

    const blob = new Blob([content], { type: "text/plain" });
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${filename || "transcript"}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  useEffect(() => {
    const stored = localStorage.getItem("user");
    const token = stored ? JSON.parse(stored).token : null;

    fetch("http://127.0.0.1:8000/transcribe/my-transcripts", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(await res.text());
        return res.json();
      })
      .then((data) => {
        const validItems = (data.items || [])
          .map((item) => {
            const filteredLines = (item.result?.lines || []).filter(
              (l) =>
                typeof l === "object" &&
                typeof l.start === "number" &&
                typeof l.end === "number" &&
                typeof l.text === "string" &&
                l.text.trim().length > 0
            );
            return filteredLines.length > 0
              ? { ...item, result: { ...item.result, lines: filteredLines } }
              : null;
          })
          .filter(Boolean);

        setTranscripts(validItems);
      })
      .catch((err) => {
        console.error(err);
        setError("❌ Failed to load transcripts.");
      });
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 font-sans">
      <div className="flex items-center mb-10">
        <DocumentTextIcon className="h-10 w-10 text-purple-500 animate-bounce mr-3" />
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 drop-shadow-md">
          My Saved Transcripts
        </h1>
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {transcripts.length === 0 ? (
        <p className="text-gray-600 italic">No transcripts saved yet.</p>
      ) : (
        <div className="space-y-8">
          {transcripts.map((item, idx) => (
            <div
              key={idx}
              className="relative group rounded-2xl bg-white/40 backdrop-blur-md border border-purple-200 shadow-xl p-6 transition-transform hover:-translate-y-1 hover:shadow-purple-200"
            >
              {/* Download Button */}
              <button
                onClick={() =>
                  downloadTranscript(item.filename, item.result?.lines || [])
                }
                title="Download Transcript"
                className="absolute top-4 right-4 flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-sm font-medium py-1.5 px-4 rounded-lg shadow-lg transition"
              >
                <ArrowDownTrayIcon className="w-4 h-4" />
                Download
              </button>

              {/* Header */}
              <h2 className="text-xl font-bold text-purple-900 mb-2 pr-24 flex items-center gap-2">
                📁{" "}
                <span className="group-hover:underline decoration-purple-400 underline-offset-4">
                  {item.filename || "Untitled"}
                </span>{" "}
                <span className="text-sm text-gray-500">({item.source})</span>
              </h2>

              {/* Transcript Body */}
              <div className="max-h-64 overflow-y-auto text-sm font-mono text-gray-800 space-y-1 scrollbar-thin scrollbar-thumb-purple-400 pr-2">
                {item.result?.lines?.map((l, i) => (
                  <p
                    key={i}
                    className="hover:bg-purple-50 rounded px-1 transition"
                  >
                    <span className="text-purple-500 font-semibold">
                      [{formatTime(l.start)} - {formatTime(l.end)}]
                    </span>{" "}
                    {l.text}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
