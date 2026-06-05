import React from "react";
import { GrUserExpert } from "react-icons/gr";
import { MdOutlineAccessTime } from "react-icons/md";
import { FaBookReader } from "react-icons/fa";
import banner from "../../assets/banner.jpeg";
import { motion } from "framer-motion";

/* ✅ Fade animation defined here */
const Fadeup = (delay = 0) => ({
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: "easeOut",
    },
  },
});

const Banner = () => {
  return (
    <section>
      <div className="container py-14 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Image */}
        <div className="flex justify-center items-center">
          <img
            src={banner}
            alt="Banner"
            className="w-[350px] md:max-w-[450px] object-cover drop-shadow"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col justify-center">
          <div className="text-center md:text-left space-y-12">

            <h1 className="text-3xl md:text-4xl font-bold leading-snug">
              The World's Leading Online Learning Platform
            </h1>

            <div className="flex flex-col gap-6">

              <motion.div
                variants={Fadeup(0.3)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex items-center gap-4 p-6 bg-[#f4f4f4]
                           rounded-2xl hover:bg-white duration-300 hover:shadow-2xl"
              >
                <FaBookReader className="text-2xl" />
                <p className="text-lg">10,000+ Courses</p>
              </motion.div>

              <motion.div
                variants={Fadeup(0.5)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex items-center gap-4 p-6 bg-[#f4f4f4]
                           rounded-2xl hover:bg-white duration-300 hover:shadow-2xl"
              >
                <GrUserExpert className="text-2xl" />
                <p className="text-lg">Expert Instruction</p>
              </motion.div>

              <motion.div
                variants={Fadeup(0.7)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex items-center gap-4 p-6 bg-[#f4f4f4]
                           rounded-2xl hover:bg-white duration-300 hover:shadow-2xl"
              >
                <MdOutlineAccessTime className="text-2xl" />
                <p className="text-lg">Lifetime Access</p>
              </motion.div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Banner;
