"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { CloudArrowUpIcon } from "@heroicons/react/24/outline";
import ReactPlayer from "react-player";
import { useAuth } from "../context/authContext";

const hhmmssToSeconds = (hh, mm, ss) => hh * 3600 + mm * 60 + ss;

const parseLine = (raw) => {
  const m = raw.match(/\[(\d{2}):(\d{2}):(\d{2})\s*-\s*(\d{2}):(\d{2}):(\d{2})\]\s*(.*)/);
  if (!m) return null;
  const [, h1, m1, s1, h2, m2, s2, text] = m;
  return {
    start: hhmmssToSeconds(+h1, +m1, +s1),
    end: hhmmssToSeconds(+h2, +m2, +s2),
    text: text.trim(),
  };
};

const normalizeLines = (rawLines = []) =>
  rawLines.map((l) => (typeof l === "string" ? parseLine(l) : l)).filter(Boolean);

const formatTime = (seconds) =>
  new Date(seconds * 1000).toISOString().substr(11, 8);

export default function MediaUploader() {
  const { user, isLoggedIn } = useAuth();

  const [mediaType, setMediaType] = useState(() => localStorage.getItem("mediaType") || "video");
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isTranscribingYouTube, setIsTranscribingYouTube] = useState(false);
  const [transcript, setTranscript] = useState(() => {
    const saved = localStorage.getItem("transcript");
    return saved ? JSON.parse(saved) : [];
  });
  const [videoUrl, setVideoUrl] = useState(() => localStorage.getItem("videoUrl") || "");
  const [errorMessage, setErrorMessage] = useState("");
  const [uploadMode, setUploadMode] = useState("local");
  const [saveSuccess, setSaveSuccess] = useState(false);

  const playerRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("mediaType", mediaType);
  }, [mediaType]);

  useEffect(() => {
    localStorage.setItem("transcript", JSON.stringify(transcript));
  }, [transcript]);

  useEffect(() => {
    localStorage.setItem("videoUrl", videoUrl);
  }, [videoUrl]);

  const onDrop = useCallback((files) => {
    if (files[0]) setFile(files[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: mediaType === "audio" ? "audio/*" : "video/*",
    maxFiles: 1,
    maxSize: 100 * 1024 * 1024,
  });

  const handleFileUpload = async () => {
    if (!file) return alert("Select a file first");
    setIsUploading(true);
    setErrorMessage("");
    try {
      const fd = new FormData();
      fd.append("file", file);

      const r = await fetch("http://127.0.0.1:8000/transcribe/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
        },
        body: fd,
      });

      if (!r.ok) throw new Error("Upload failed");
      const { lines } = await r.json();
      const parsed = normalizeLines(lines);
      setTranscript(parsed);
      setVideoUrl(URL.createObjectURL(file));
    } catch (err) {
      console.error(err);
      setErrorMessage("Upload / Transcribe failed");
    } finally {
      setIsUploading(false);
    }
  };

  const handleYouTubeSubmit = async () => {
    if (!url.trim()) return alert("Paste a YouTube URL");
    setIsTranscribingYouTube(true);
    setErrorMessage("");
    try {
      const r = await fetch("http://127.0.0.1:8000/transcribe/youtube", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
        },
        body: JSON.stringify({ url }),
      });

      if (!r.ok) {
        const errorData = await r.json().catch(() => ({}));
        throw new Error(errorData?.detail || "YouTube transcription failed");
      }

      const { lines } = await r.json();
      const parsed = normalizeLines(lines);
      setTranscript(parsed);
      setVideoUrl(url);
    } catch (err) {
      console.error(err);
      setErrorMessage(err.message || "YouTube transcription failed");
    } finally {
      setIsTranscribingYouTube(false);
    }
  };

  const handleSaveTranscript = async (transcriptData) => {
    const token = localStorage.getItem("token");
    if (!token) return alert("❌ Please log in to save your transcript.");

    try {
      const res = await fetch("http://127.0.0.1:8000/transcribe/save-transcript", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(transcriptData),
      });

      if (!res.ok) throw new Error("Save failed");
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error("❌ Save error:", err);
      alert("❌ Failed to save transcript");
    }
  };

  const seekTo = (sec) => {
    if (mediaType === "audio") {
      const audio = audioRef.current;
      if (audio) {
        audio.currentTime = sec;
        audio.play();
      }
    } else {
      const player = playerRef.current;
      if (!player) return;

      const yt = player.getInternalPlayer("youtube");
      if (yt?.seekTo) {
        yt.seekTo(sec, true);
        yt.playVideo?.();
      } else {
        const internal = player.getInternalPlayer();
        if (internal?.seekTo) internal.seekTo(sec);
        else if (typeof internal.currentTime === "number") {
          internal.currentTime = sec;
          internal.play?.();
        }
      }
    }
  };

  const downloadText = () => {
    const content = transcript
      .map((l) => `[${formatTime(l.start)} - ${formatTime(l.end)}] ${l.text}`)
      .join("\n");
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transcript.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadSRT = () => {
    const srt = transcript
      .map((l, i) => {
        const toSRTTime = (s) =>
          new Date(s * 1000).toISOString().substr(11, 8).replace(".", ",") + "0";
        return `${i + 1}\n${toSRTTime(l.start)} --> ${toSRTTime(l.end)}\n${l.text}\n`;
      })
      .join("\n");
    const blob = new Blob([srt], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transcript.srt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = () => {
    const content = transcript
      .map((l) => `[${formatTime(l.start)} - ${formatTime(l.end)}] ${l.text}`)
      .join("\n");
    navigator.clipboard.writeText(content);
    alert("📋 Transcript copied to clipboard!");
  };

  const handleClearAll = () => {
    setTranscript([]);
    setVideoUrl("");
    setFile(null);
    setUrl("");
    setErrorMessage("");
    localStorage.removeItem("transcript");
    localStorage.removeItem("videoUrl");
  };

  return (
    <div className="min-h-screen bg-purple-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-xl p-8 rounded-3xl">
        <h1 className="text-3xl font-bold text-center text-purple-700 mb-6">
          {mediaType === "video" ? "Video" : "Audio"} to Text Converter
        </h1>

        {/* Media type and source mode selection */}
        <div className="flex justify-center flex-wrap gap-4 mb-6">
          {["video", "audio"].map((t) => (
            <button
              key={t}
              onClick={() => {
                setMediaType(t);
                setFile(null);
                setTranscript([]);
                setUrl("");
                setUploadMode("local");
              }}
              className={`px-6 py-2 rounded-full transition font-medium text-base shadow ${
                mediaType === t
                  ? "bg-purple-700 text-white"
                  : "bg-purple-100 text-purple-700 hover:bg-purple-200"
              }`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}

          {["local", "youtube"].map((mode) => (
            <button
              key={mode}
              onClick={() => {
                setUploadMode(mode);
                setFile(null);
                setTranscript([]);
                setUrl("");
                setVideoUrl("");
              }}
              className={`px-6 py-2 rounded-full text-base font-semibold ${
                uploadMode === mode
                  ? "bg-purple-600 text-white"
                  : "bg-purple-100 text-purple-700 hover:bg-purple-200"
              }`}
            >
              {mode === "local" ? "Upload File" : "YouTube URL"}
            </button>
          ))}
        </div>

        {/* File Upload */}
        {uploadMode === "local" && (
          <div className="mb-6">
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl p-10 text-center transition cursor-pointer ${
                isDragActive ? "border-purple-500 bg-purple-50" : "border-gray-300"
              }`}
            >
              <input {...getInputProps()} />
              <CloudArrowUpIcon className="h-10 w-10 mx-auto text-purple-400" />
              <p className="mt-3 text-gray-600 text-lg">
                {file ? file.name : "Drag & drop or click to upload a file"}
              </p>
            </div>

            <button
              onClick={handleFileUpload}
              disabled={isUploading || !file}
              className={`w-full py-3 mt-4 rounded-lg font-semibold text-white text-lg ${
                isUploading ? "bg-purple-400" : "bg-purple-600 hover:bg-purple-700 transition"
              } disabled:opacity-50`}
            >
              {isUploading ? "Uploading & Transcribing…" : "Upload & Transcribe File"}
            </button>
          </div>
        )}

        {/* YouTube Input */}
        {uploadMode === "youtube" && (
          <div className="mb-6">
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste YouTube URL"
              className="w-full border border-gray-300 p-4 text-lg rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              onClick={handleYouTubeSubmit}
              disabled={isTranscribingYouTube || !url}
              className={`w-full py-3 mt-4 rounded-lg font-semibold text-white text-lg ${
                isTranscribingYouTube
                  ? "bg-purple-400"
                  : "bg-purple-600 hover:bg-purple-700 transition"
              } disabled:opacity-50`}
            >
              {isTranscribingYouTube ? "Fetching Transcript…" : "Transcribe YouTube Video"}
            </button>
          </div>
        )}

        {/* Audio / Video Player */}
        {mediaType === "audio" && videoUrl && (
          <div className="w-full mt-4 mb-4 flex justify-center">
            <audio controls ref={audioRef} src={videoUrl} className="w-full max-w-2xl rounded-lg" />
          </div>
        )}

        {mediaType === "video" && videoUrl && (
          <div className="w-full mb-6">
            <ReactPlayer
              ref={playerRef}
              url={videoUrl}
              controls
              width="100%"
              height={400}
              className="rounded-lg overflow-hidden"
            />
          </div>
        )}

        {/* Transcript Output */}
        <h2 className="font-semibold text-xl text-purple-700 mb-2">Transcript</h2>
        <div className="bg-gray-100 p-6 rounded-xl max-h-72 overflow-y-auto text-base">
          {transcript.length === 0 ? (
            <p className="text-gray-500">No transcript yet.</p>
          ) : (
            transcript.map((l, i) => (
              <p
                key={i}
                className="cursor-pointer hover:text-purple-700 mb-1"
                onClick={() => seekTo(l.start)}
              >
                [{formatTime(l.start)} - {formatTime(l.end)}] {l.text}
              </p>
            ))
          )}
        </div>

        {/* Buttons */}
        {transcript.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-4 justify-center">
            <button
              onClick={() =>
                handleSaveTranscript({
                  lines: transcript,
                  fileName: uploadMode === "local" ? file?.name : url,
                  source: uploadMode === "local" ? "upload" : "youtube",
                })
              }
              disabled={!isLoggedIn}
              className="px-6 py-3 rounded-lg bg-purple-700 text-white font-semibold hover:bg-purple-800"
            >
              Save Transcript
            </button>

            <button onClick={downloadText} className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition font-semibold">
              Download .txt
            </button>

            <button onClick={downloadSRT} className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition font-semibold">
              Download .srt
            </button>

            <button onClick={copyToClipboard} className="px-4 py-2 rounded-lg bg-yellow-500 text-white hover:bg-yellow-600 transition font-semibold">
              Copy to Clipboard
            </button>

            <button onClick={handleClearAll} className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition font-semibold">
              Clear All
            </button>
          </div>
        )}

        {saveSuccess && <p className="text-green-600 mt-2 text-center">✅ Transcript saved!</p>}
        {errorMessage && <p className="text-red-600 mt-4 text-center">{errorMessage}</p>}
      </div>
    </div>
  );
}
