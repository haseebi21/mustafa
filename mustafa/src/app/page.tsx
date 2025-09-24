// src/app/page.tsx
"use client";

import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 to-white text-gray-900 flex flex-col items-center justify-center px-6 py-12">
      {/* Hero Section */}
      <section className="text-center max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Welcome to <span className="text-indigo-600">Assignment Hub</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          Hum provide karte hain{" "}
          <span className="font-semibold text-indigo-500">Assignments</span>{" "}
          writing aur academic help students ke liye – fast, reliable aur
          professional service ke sath.
        </p>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-semibold transition">
          Get Help Now
        </button>
      </section>

      {/* Services Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-6xl w-full">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-indigo-600 mb-3">
            Essay Writing
          </h2>
          <p className="text-gray-600">
            High-quality essays jo aapke academic standards ko meet karte hain.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-indigo-600 mb-3">
            Research Papers
          </h2>
          <p className="text-gray-600">
            Detailed aur well-researched papers jo har topic pe available hain.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-indigo-600 mb-3">
            Project Help
          </h2>
          <p className="text-gray-600">
            College aur university projects mein expert guidance aur solutions.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm">
        © {new Date().getFullYear()} Assignment Hub. All rights reserved.
      </footer>
    </main>
  );
};

export default Home;
