import React from "react";
import { motion } from "framer-motion";

const teamMembers = [
  {
    name: "Dr. Emma Watson",
    role: "Founder & CEO",
    img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    bio: "Driven by a mission to make quality healthcare accessible to everyone.",
  },
  {
    name: "Dr. James Carter",
    role: "Chief Pharmacist",
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    bio: "Innovating safe and effective pharmaceutical care solutions.",
  },
  {
    name: "Sophia Lee",
    role: "Operations Manager",
    img: "https://images.unsplash.com/photo-1603415526960-58f62b76de10?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    bio: "Focused on delivering seamless customer experiences.",
  },
];

const About = () => {
  return (
    <div className="bg-white min-h-screen py-16 px-6 md:px-20">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-blue-700"
        >
          Meet Our Dedicated Team
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-gray-600 max-w-3xl mx-auto text-lg"
        >
          We are a passionate group of professionals committed to improving lives through innovative pharmacy services and expert care.
        </motion.p>
      </section>

      {/* Team Members */}
      <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-3 max-w-6xl mx-auto">
        {teamMembers.map(({ name, role, img, bio }) => (
          <motion.div
            key={name}
            className="bg-gradient-to-br from-blue-50 to-white shadow-md rounded-xl p-6 text-center hover:shadow-xl transition"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={img}
              alt={name}
              className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-white shadow-md mb-4"
              loading="lazy"
            />
            <h3 className="text-xl font-bold text-blue-800">{name}</h3>
            <p className="text-blue-600 font-medium mb-2">{role}</p>
            <p className="text-gray-600 text-sm">{bio}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default About;
