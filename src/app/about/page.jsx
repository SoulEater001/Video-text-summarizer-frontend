import React from "react";
import {
  BoltIcon,
  SpeakerWaveIcon,
  DocumentTextIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

export default function AboutPage() {
  const features = [
    {
      title: "Fast Processing",
      description:
        "Receive transcripts in seconds. Our AI engine is optimized for speed without compromising accuracy.",
      icon: <BoltIcon className="h-5 w-5 text-indigo-600 group-hover:text-pink-600 transition-colors duration-300" />,
    },
    {
      title: "Accurate Transcripts",
      description:
        "Leverages advanced speech-to-text models to ensure exceptional transcription accuracy.",
      icon: <SpeakerWaveIcon className="h-5 w-5 text-indigo-600 group-hover:text-pink-600 transition-colors duration-300" />,
    },
    {
      title: "YouTube Link Support",
      description:
        "Paste any YouTube URL to instantly transcribe spoken content from videos.",
      icon: <DocumentTextIcon className="h-5 w-5 text-indigo-600 group-hover:text-pink-600 transition-colors duration-300" />,
    },
    {
      title: "Noise & Silence Filtering",
      description:
        "Automatically removes background noise and long silences for a cleaner transcript.",
      icon: <SparklesIcon className="h-5 w-5 text-indigo-600 group-hover:text-pink-600 transition-colors duration-300" />,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-100 via-sky-50 to-indigo-100">
      {/* Content */}
      <div className="flex-grow px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto mt-8">
          {/* Hero Section */}
          <header className="text-center mb-20">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                About LightScript
              </span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-slate-700 font-light">
              Transforming spoken audio into clear, searchable text using
              advanced AI transcription.
            </p>
          </header>

          {/* Our Mission Section */}
          <section className="mb-16">
            <div className="bg-white/70 backdrop-blur-lg shadow-xl rounded-2xl p-8 md:p-12 hover:shadow-2xl border-t-4 border-indigo-600">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                Our Mission
              </h2>
              <p className="text-slate-700 text-sm sm:text-base leading-6 sm:leading-6">
                In today’s information-rich world, vital insights are often
                hidden in hours of audio or video. LightScript makes them
                instantly accessible by converting YouTube links and local files
                into accurate, structured text.
                <br />
                <br />
                Whether you're a student, content creator, or professional,
                LightScript empowers you to extract meaning from spoken
                content—effortlessly and instantly.
              </p>
            </div>
          </section>

          {/* How It Works Section */}
          <section className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
              How LightScript Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                "Upload an audio/video file or paste a YouTube link",
                "AI processes and enhances the audio for clarity",
                "Receive a searchable, timestamped transcript",
                "Download, share, or integrate it into your workflow",
              ].map((step, idx) => (
                <div
                  key={idx}
                  className="group bg-white/70 backdrop-blur-lg shadow-lg rounded-2xl p-6 hover:shadow-2xl hover:scale-[1.02] transition-all border border-transparent hover:border-pink-500"
                >
                  <div className="text-indigo-600 group-hover:text-pink-600 text-xl font-semibold mb-1 transition-colors duration-300">
                    Step {idx + 1}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Features Section */}
          <section className="mb-16">
            <div className="bg-white/70 backdrop-blur-lg shadow-xl rounded-2xl p-8 md:p-12 hover:shadow-2xl border-t-4 border-indigo-600 transition-all">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                Key Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="group flex items-start bg-slate-50/60 p-4 rounded-lg hover:shadow-md transition border border-transparent hover:border-pink-500"
                  >
                    <div className="mr-3 mt-1">{feature.icon}</div>
                    <div>
                      <h3 className="text-base font-medium text-slate-700 mb-0.5 group-hover:text-pink-600 transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Technology Section */}
          <section className="mb-20">
            <div className="bg-white/70 backdrop-blur-lg shadow-xl rounded-2xl p-8 md:p-12 hover:shadow-2xl border-t-4 border-indigo-600 transition-all">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                Our Technology
              </h2>
              <p className="text-slate-700 text-sm sm:text-base leading-6 sm:leading-6 mb-3">
                LightScript uses cutting-edge speech recognition and natural
                language processing to deliver crystal-clear transcripts.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-6 sm:leading-6">
                Our backend leverages transformer-based models fine-tuned for
                transcription accuracy and context awareness. The result is not
                just raw text, but readable, structured transcripts that capture
                meaning.
                <br />
                <br />
                Each uploaded file contributes to ongoing machine learning
                improvements, helping us enhance model accuracy and speed for
                everyone.
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full bg-slate-800 text-slate-400 text-xs py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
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
            intelligent audio transcription.
          </p>
        </div>
      </footer>
    </div>
  );
}
