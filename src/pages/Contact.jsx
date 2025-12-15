import React, { useState } from "react";
import { motion } from "framer-motion";
import "./Contact.css";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log("Form Data:", form);
    alert("Message sent!");
  };

  return (
    <section className="contact">
      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Contact Me
      </motion.h2>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <motion.input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          onChange={handleChange}
          whileFocus={{ scale: 1.02, borderColor: "#007bff" }}
        />
        <motion.input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          onChange={handleChange}
          whileFocus={{ scale: 1.02, borderColor: "#007bff" }}
        />
        <motion.textarea
          name="message"
          placeholder="Your Message"
          required
          onChange={handleChange}
          whileFocus={{ scale: 1.02, borderColor: "#007bff" }}
        />
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05, backgroundColor: "#0056b3" }}
          whileTap={{ scale: 0.95 }}
        >
          Send Message
        </motion.button>
      </motion.form>
    </section>
  );
};

export default Contact;
