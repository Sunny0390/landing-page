import React, { useState } from "react";
import { FaBell } from "react-icons/fa";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

const Subscribe = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    if (!validateEmail(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    try {
      setLoading(true);

      // 🔥 Replace with your real API endpoint
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error("Something went wrong");
      }

      toast.success("Successfully subscribed 🎉");
      setEmail("");
    } catch (error) {
      toast.error("Subscription failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-[#f4f4f4]">
      <div
        className="relative container mx-auto py-24 md:py-32 px-4 
        bg-[url('/bg.jpeg')] bg-no-repeat bg-cover bg-center rounded-3xl overflow-hidden"
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative flex justify-center"
        >
          <div className="text-center space-y-6 max-w-[500px] text-white px-4">
            <h1 className="text-3xl md:text-4xl font-bold leading-snug">
              450k+ Students Are Learning From Us
            </h1>

            <p className="text-gray-200 text-sm md:text-base">
              Join our newsletter and stay updated with new courses, tips,
              and exclusive offers.
            </p>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 mt-6"
            >
              <input
                type="email"
                placeholder="Enter your email"
                required
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-3 rounded-full 
                bg-white/20 backdrop-blur-md 
                text-white placeholder-gray-300 
                border border-white/30 
                focus:ring-2 focus:ring-primary 
                outline-none transition"
              />

              <motion.button
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={loading}
                aria-label="Subscribe to newsletter"
                className="flex items-center justify-center gap-2 
                bg-primary px-6 py-3 rounded-full font-semibold 
                transition-all duration-300 
                hover:scale-105 hover:bg-primary/90 
                disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Subscribing..." : "Subscribe"}
                {!loading && <FaBell />}
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Subscribe;
