// src/components/Navbar.js
import React from "react";
import { Link } from "react-scroll";

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-8 flex justify-between items-center h-20">
        <div className="text-2xl font-bold text-blue-600">My Portfolio</div>
        <ul className="flex space-x-8 text-black font-medium">
          <li>
            <Link to="hero" smooth={true} duration={500} className="cursor-pointer hover:text-blue-600">
              Home
            </Link>
          </li>
          <li>
            <Link to="about" smooth={true} duration={500} className="cursor-pointer hover:text-blue-600" offset={-80}>
              About
            </Link>
          </li>
          <li>
            <Link to="projects" smooth={true} duration={500} className="cursor-pointer hover:text-blue-600">
              Projects
            </Link>
          </li>
          <li>
            <Link to="skills" smooth={true} duration={500} className="cursor-pointer hover:text-blue-600">
              Skills
            </Link>
          </li>
          <li>
            <Link to="contact" smooth={true} duration={500} className="cursor-pointer hover:text-blue-600">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
