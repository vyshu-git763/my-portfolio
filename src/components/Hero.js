// src/components/Hero.js
import React from "react";
import { motion } from "framer-motion";
import profileImg from "../assets/canvapicture.jpg";
import { Link } from "react-scroll";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col items-center justify-center text-center bg-white pt-24">
      <motion.img
        src={profileImg}
        alt="Profile"
        className="w-40 h-40 rounded-full shadow-xl border-4 border-blue-600 mb-6 object-cover"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
      />

      <motion.h1
        className="text-4xl md:text-6xl font-bold text-black mb-3"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Hi, I’m <span className="text-blue-600">Vyshnavi</span>
      </motion.h1>

      <motion.p
        className="text-lg md:text-2xl text-black mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        Web Developer | Aspiring Product Manager
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <Link
          to="projects"
          smooth={true}
          duration={500}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-black transition-colors cursor-pointer shadow-md"
        >
          View My Work
        </Link>
      </motion.div>
    </section>
  );
}
