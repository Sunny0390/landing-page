import React from "react";
import Navbar from "../Navbar/Navbar";
import cart from "../../assets/cart.jpeg";

const Hero = () => {
  return (
    <section className="bg-amber-50 overflow-hidden relative">
      <Navbar />

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 min-h-[650px] items-center px-4 gap-10">
        
        {/* TEXT SECTION */}
        <div className="space-y-6">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Let's Learn to Build a{" "}
            <span className="text-green-500">Website</span> for Your Business
          </h1>

          <p className="text-gray-600 max-w-md">
            Build modern, responsive websites that help your business grow and stand out online.
          </p>

          <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-300">
            Get Started
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>

        {/* IMAGE SECTION */}
        <div className="flex justify-center md:justify-end">
          <img
            src={cart}
            alt="Shopping cart"
            className="w-[320px] md:w-[420px] lg:w-[480px] object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;