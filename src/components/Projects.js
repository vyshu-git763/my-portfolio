// src/components/Projects.js
import React from "react";
import { motion } from "framer-motion";
import feedbackImg from "../assets/FeedBack System.png";
import firmImg from "../assets/FirmProject.png"
const projects = [
    {
    title:"Firm Project",
    description: "Developed a responsive business website for a company secretary firm using React.js, featuring interactive navigation through services and real-time client communication.",
    image: firmImg,
    link: "https://github.com/vyshu-git763/firm_project",
  }, 
  {
    title: "FeedBack System",
    description: "A feedback system with secure login and role-based dashboards, supporting real-world HR workflows",
    image: feedbackImg,
    link: "https://feedback-frontend-skur.onrender.com/",
  },
  {
    title: "AirEase",
    description: "Created a dynamic flight booking web app enabling users to search, filter, and book domestic flights, with persistent bookings and reusable UI components using HTML, CSS, and JavaScript",
    image: "/logo192.png",
link:"https://github.com/vyshu-git763/flightfinder",
},
  {
    title: "Laptop Price Analysis",
    description: "Conducted statistical data analysis and visualization to identify trends and factors affecting laptop prices using Python, Matplotlib, and Seaborn",
    image: "/logo192.png",
    link: "https://github.com/yourusername/chat-app",
  },
];

export default function Projects() {
  return (
    <motion.section
      className="py-20 px-8 md:px-20 bg-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-4xl font-bold text-blue-600 mb-10 text-center">Projects</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-white text-black rounded-xl shadow-lg overflow-hidden cursor-pointer"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-2xl font-semibold">{project.title}</h3>
              <p className="mt-2">{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-blue-600 hover:underline"
              >
                View Project
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
