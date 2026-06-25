import React from "react";
import { motion } from "framer-motion";

const Card = ({ title, description, image, link, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15, type: "spring" }}
      className="bg-[#18181b] rounded-2xl shadow-lg overflow-hidden border border-gray-800 hover:shadow-2xl hover:scale-[1.03] transition-transform duration-300 group flex flex-col"
    >
      <div className="relative w-full h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="flex-1 flex flex-col p-5">
        <h4 className="text-xl font-bold text-white mb-2 font-raleway group-hover:text-blue-400 transition-colors duration-300">
          {title}
        </h4>
        <p className="text-gray-400 text-sm mb-4 flex-1 font-poppins">
          {description}
        </p>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-auto px-4 py-2 rounded-lg bg-white text-black font-semibold shadow hover:bg-blue-600 hover:text-white transition-colors duration-300"
          >
            View Project
          </a>
        )}
      </div>
    </motion.div>
  );
};

export default Card;
