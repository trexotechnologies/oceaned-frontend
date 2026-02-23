import React from "react";

const GlassCard = () => {
  return (
    // <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 p-6">
    <div className=" ">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-lg p-6 max-w-sm w-full text-white">
        <h2 className="text-2xl font-bold mb-2">Glassmorphism Card</h2>
        <p className="text-sm">
          This is a simple card with a glass effect using Tailwind CSS. It uses
          transparency, blur, and a subtle border for a frosted glass feel.
        </p>
        <button className="mt-4 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-white transition">
          Click Me
        </button>
      </div>
    </div>
  );
};

export default GlassCard;
