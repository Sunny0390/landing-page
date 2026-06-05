import React from "react";
import photo1 from "../../assets/photo1.jpg";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.25 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Banner = () => {
  return (
    <section>
      <div className="container py-14 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <img
            src={photo1}
            alt="Community"
            className="w-[300px] md:w-[450px] rounded-xl shadow-xl"
          />
        </motion.div>

        {/* Text */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center md:text-left max-w-[500px] space-y-6"
        >
          <motion.h1 variants={fadeUp} className="text-3xl md:text-4xl font-bold">
            Join Our Community To Start The Journey
          </motion.h1>

          <motion.p variants={fadeUp} className="text-dark2">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Nostrum cumque, vel deleniti rem repudiandae maxime deserunt
            laudantium quaerat.
          </motion.p>

          <motion.a
            variants={fadeUp}
            href="https://chat.whatsapp.com/FQSKgJSfleIAhlLYf5Svym0"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="primary-btn inline-block px-8 py-3"
          >
            Join Now
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
};

export default Banner;
