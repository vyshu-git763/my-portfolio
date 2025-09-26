// src/components/Skills.js
import React from "react";
import { motion } from "framer-motion";

const technicalSkills = ["Java","Python","Sql","ReactJs","FastAPI","PowerBI","GIT", "JavaScript", "Tailwind CSS", "HTML", "CSS"];
const softSkills = ["Communication", "Problem Solving", "Teamwork", "Time Management", "Adaptability"];

export default function Skills() {
  return (
    <motion.section
      id="skills"
      className="py-20 px-8 md:px-20 bg-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-4xl font-bold text-blue-600 mb-10 text-center">Skills</h2>
      <div className="grid md:grid-cols-2 gap-10">
        {/* Technical Skills */}
        <div className="bg-white text-black rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold mb-6">Technical Skills</h3>
          <ul className="space-y-3">
            {technicalSkills.map((skill, index) => (
              <li key={index} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
                {skill}
              </li>
            ))}
          </ul>
        </div>

        {/* Soft Skills */}
        <div className="bg-white text-black rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold mb-6">Soft skills

</h3>
          <ul className="space-y-3">
            {softSkills.map((skill, index) => (
              <li key={index} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.section>
  );
}
