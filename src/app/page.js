"use client";
import { useState, useRef } from "react";

export default function Home() {
  const [person1, setPerson1] = useState("");
  const [person2, setPerson2] = useState("");
  const [percentage, setPercentage] = useState(null);
  const [message, setMessage] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const progressRef = useRef(null);

  const messages = [
    { min: 95, text: "Soulmates! 💖" },
    { min: 85, text: "Perfect Match 💘" },
    { min: 75, text: "Great Chemistry! 💞" },
    { min: 65, text: "Looking Good! 💓" },
    { min: 50, text: "Cute Pair! 💗" },
  ];

  function getMessage(pct) {
    for (let m of messages) {
      if (pct >= m.min) return m.text;
    }
    return "A lovely connection! 💝";
  }

  const handleCalculate = (e) => {
    e.preventDefault();
    if (!person1.trim() || !person2.trim()) return;
    // Generate a random percentage between 50 and 100
    const pct = Math.floor(Math.random() * 51) + 50;
    setPercentage(pct);
    setMessage(getMessage(pct));
    setShowResult(true);
    setIsCopied(false);
    setTimeout(() => {
      if (progressRef.current) {
        progressRef.current.classList.remove("animate-none");
      }
    }, 100);
  };

  const handleClear = () => {
    setPerson1("");
    setPerson2("");
    setPercentage(null);
    setMessage("");
    setShowResult(false);
    setIsCopied(false);
  };

  const handleShare = () => {
    const resultText = `💘 Love Calculator Result 💘\n${person1} ❤️ ${person2}: ${percentage}% - ${message}`;
    navigator.clipboard.writeText(resultText).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1500);
    });
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-rose-100 to-white">
      <div className="w-full max-w-md mx-auto p-6 rounded-3xl shadow-2xl bg-white/80 backdrop-blur-md border border-pink-200 relative">
        {/* Glowing hearts background */}
        <div className="absolute -top-8 -left-8 opacity-30 pointer-events-none select-none animate-pulse">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <path d="M40 70C40 70 10 50 10 30C10 17.5 27.5 10 40 25C52.5 10 70 17.5 70 30C70 50 40 70 40 70Z" fill="#f472b6"/>
          </svg>
        </div>
        <div className="absolute -bottom-8 -right-8 opacity-20 pointer-events-none select-none animate-pulse">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <path d="M40 70C40 70 10 50 10 30C10 17.5 27.5 10 40 25C52.5 10 70 17.5 70 30C70 50 40 70 40 70Z" fill="#fda4af"/>
          </svg>
        </div>
        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-pink-600 mb-6 drop-shadow-lg flex items-center justify-center gap-2">
          <span>Love Calculator</span>
          <span role="img" aria-label="love">💘</span>
        </h1>
        {/* Form */}
        <form onSubmit={handleCalculate} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-pink-500" htmlFor="person1">
              Person 1 Name
            </label>
            <input
              id="person1"
              type="text"
              className="rounded-xl border border-pink-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white/70 placeholder-pink-300 transition"
              placeholder="e.g. Romeo"
              value={person1}
              onChange={(e) => setPerson1(e.target.value)}
              required
              maxLength={30}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-pink-500" htmlFor="person2">
              Person 2 Name
            </label>
            <input
              id="person2"
              type="text"
              className="rounded-xl border border-pink-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white/70 placeholder-pink-300 transition"
              placeholder="e.g. Juliet"
              value={person2}
              onChange={(e) => setPerson2(e.target.value)}
              required
              maxLength={30}
            />
          </div>
          <button
            type="submit"
            className="mt-2 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold py-2 rounded-xl shadow-md hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
            disabled={!person1.trim() || !person2.trim()}
          >
            <span>Calculate Love %</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 8l8 8 8-8"/>
            </svg>
          </button>
        </form>
        {/* Result */}
        {showResult && (
          <div className="mt-8 flex flex-col items-center gap-4 animate-fade-in">
            {/* Heart Progress Animation */}
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full"
              >
                <defs>
                  <linearGradient id="heartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f472b6" />
                    <stop offset="100%" stopColor="#f43f5e" />
                  </linearGradient>
                  <clipPath id="heartClip">
                    <path d="M50 85C50 85 10 60 10 35C10 20 30 10 50 30C70 10 90 20 90 35C90 60 50 85 50 85Z" />
                  </clipPath>
                </defs>
                {/* Heart outline */}
                <path
                  d="M50 85C50 85 10 60 10 35C10 20 30 10 50 30C70 10 90 20 90 35C90 60 50 85 50 85Z"
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="4"
                  opacity="0.3"
                />
                {/* Heart fill (animated) */}
                <g clipPath="url(#heartClip)">
                  <rect
                    ref={progressRef}
                    x="0"
                    y={100 - (percentage * 0.55)}
                    width="100"
                    height={percentage * 0.55}
                    fill="url(#heartGradient)"
                    className="transition-all duration-1000"
                    style={{
                      transitionProperty: "y, height",
                    }}
                  />
                </g>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-4xl font-extrabold text-pink-600 drop-shadow-lg">
                {percentage}%
              </span>
            </div>
            {/* Fun message */}
            <div className="text-lg font-semibold text-rose-500 text-center">
              {person1} <span className="text-pink-400">❤️</span> {person2}
            </div>
            <div className="text-md font-medium text-pink-500 text-center">
              {message}
            </div>
            {/* Progress bar (for extra visual) */}
            <div className="w-full mt-2">
              <div className="w-full bg-pink-100 rounded-full h-4 shadow-inner">
                <div
                  className="h-4 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 transition-all duration-1000"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
            {/* Buttons */}
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleClear}
                className="bg-white border border-pink-200 text-pink-500 font-bold py-2 px-4 rounded-xl shadow hover:bg-pink-50 transition"
              >
                Clear Results
              </button>
              <button
                onClick={handleShare}
                className="bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold py-2 px-4 rounded-xl shadow hover:scale-105 transition-all duration-200 flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 17l4 4 4-4m-4-5v9"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 12v7a2 2 0 01-2 2H6a2 2 0 01-2-2v-7"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 5l-4-4-4 4"/>
                </svg>
                {isCopied ? "Copied!" : "Share Result"}
              </button>
            </div>
          </div>
        )}
      </div>
      {/* Animations */}
      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px);}
          to { opacity: 1; transform: translateY(0);}
        }
        .animate-fade-in {
          animation: fade-in 0.7s cubic-bezier(.4,0,.2,1);
        }
      `}</style>
    </main>
  );
}
