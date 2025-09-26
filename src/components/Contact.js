// src/components/Contact.js
import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = {
      name: form.name,
      email: form.email,
      message: form.message,
      access_key: "b0fd33f9-f7df-4c36-b9e4-48152988961e", // replace with your Web3Forms API key
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        alert(`Thank you, ${form.name}! Message sent.`);
        setForm({ name: "", email: "", message: "" });
      } else {
        alert("Oops! Something went wrong. Please try again.");
        console.error(result);
      }
    } catch (error) {
      console.error(error);
      alert("Error sending message. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.section
      id="contact"
      className="py-20 px-8 md:px-20 bg-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-4xl font-bold text-blue-600 mb-10 text-center">Contact Me</h2>

      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto flex flex-col gap-6">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          className="p-4 border border-blue-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          className="p-4 border border-blue-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          className="p-4 border border-blue-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-black transition-colors"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>

      <div className="mt-10 text-center text-black">
        <p>Or reach me on:</p>
        <p className="mt-2">
          <a href="mailto:pikachoo.2957@gmail.com" className="text-blue-600 hover:underline">
            Gmail
          </a>{" "}
          |{" "}
          <a href="https://github.com/vyshu-git763" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
            GitHub
          </a>{" "}
          |{" "}
          <a href="https://www.linkedin.com/in/kumanduri-anantha-venkata-sri-vyshnavi-23654b267/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
            LinkedIn
          </a>
        </p>
      </div>
    </motion.section>
  );
}
