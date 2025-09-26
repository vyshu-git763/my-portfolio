// src/components/About.js
import React from "react";
import { motion } from "framer-motion";
import profileImg from "../assets/canvapicture.jpg";

export default function About() {
    return (
        <motion.section
            className="py-20 px-8 md:px-20 bg-white grid md:grid-cols-2 gap-10 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            <div>
                <h2 className="text-4xl font-bold text-blue-600 mb-6">About Me</h2>
                <p className="text-black text-lg leading-relaxed mb-4">
                    I’m a web developer enthusiast on a mission to turn creativity and code into seamless, user-friendly websites. Fueled by coffee and curiosity, I enjoy bringing designs to life with React.js and Tailwind, while making sure the backend hums smoothly with Python and SQL.
                </p>
                <p className="text-black text-lg leading-relaxed mb-4">
                    When I’m not debugging or building interactive components, you’ll find me reading stories, watching movies, or unleashing my inner performer through singing and dancing. Problem-solving and teamwork are my jam, and I’m excited to build a career where technology meets creativity every day.
                </p>
                <p className="text-black text-lg leading-relaxed">
                    In short: a techie storyteller fueled by caffeine, creativity, and the occasional dance break (JavaScript skills included, no bugs guaranteed).
                </p>


            </div>

            <motion.img
                src={profileImg}
                alt="About Me"
                className="rounded-2xl shadow-lg w-80 mx-auto"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
            />
        </motion.section>
    );
}
