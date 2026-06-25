import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Smart Parking Dashboard",
    description:
      "Track your parking space availability and manage bookings. Built using React, NodeJS, and MongoDB.",
    techStack: ["React", "Tailwind", "NodeJS", "MongoDB"],
    image: "/assets/project1.png",
    sourceCode: "https://github.com/IamUtkarshRaj/Smart_Parking_Dashboard",
    liveDemo: "#",
  },
  {
    title: "Chat App: ChitChat",
    description:
      "A real-time chat application using MERN stack with Socket.io for instant messaging.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    image: "/assets/project2.png",
    sourceCode: "https://github.com/IamUtkarshRaj/FullStack-Chat-App-ChitChat",
    liveDemo: "https://fullstack-chat-app-chitchat.onrender.com/",
  },
  {
    title: "Movie Magic",
    description:
      "A movie discovery app using The Movie Database API. Displays popular movies and their details.",
    techStack: ["React", "Tailwind", "JavaScript", "API"],
    image: "/assets/project3.png",
    sourceCode: "https://github.com/IamUtkarshRaj/movie-magic",
    liveDemo: "https://movie-magic-khaki.vercel.app/",
  },
  {
    title: "My Portfolio Website",
    description:
      "A responsive portfolio website built with React and Tailwind to showcase my work, skills, and experiences.",
    techStack: ["React", "Tailwind", "Framer Motion", "Threejs"],
    image: "/assets/project4.png",
    sourceCode: "https://github.com/IamUtkarshRaj/portfolio",
    liveDemo: "https://your-portfolio.com",
  },
];

// Tech colors mapping
const techColors = {
  React: "bg-blue-500",
  Tailwind: "bg-teal-500",
  "Spring Boot": "bg-green-600",
  MongoDB: "bg-green-500",
  "Node.js": "bg-lime-500",
  Express: "bg-gray-600",
  HTML: "bg-orange-500",
  CSS: "bg-blue-400",
  JavaScript: "bg-yellow-500",
  API: "bg-purple-500",
  "Framer Motion": "bg-pink-500",
  Threejs: "bg-blue-600"
};

const Projects = () => {
  return (
    <section id="work" className="bg-black text-white py-16 px-6">
      <div className="max-w-7xl mx-auto text-center mb-10">
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 uppercase tracking-widest bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent drop-shadow-lg font-raleway animate-pulse">
          Projects
        </h2>
        <p className="text-lg sm:text-xl text-gray-300 font-poppins max-w-2xl mx-auto leading-relaxed">
          <span className="font-semibold text-white">
            Showcasing creativity, code, and real-world impact.
          </span>{" "}
          Dive into a selection of my favorite builds—crafted with passion,
          modern tech, and a love for solving problems.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300 relative group"
          >
            {/* Image with simple hover effect */}
            <div className="relative overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover transition duration-300 group-hover:brightness-110"
              />
            </div>

            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-4">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className={`${
                      techColors[tech] || "bg-gray-700"
                    } text-white text-xs px-3 py-1 rounded-full`}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex justify-between">
                <a
                  href={project.sourceCode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-md transition backdrop-blur-lg bg-white/10 border border-white/20 hover:bg-white/20"
                >
                  <FaGithub /> Source
                </a>
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white text-gray-900 hover:bg-gray-200 px-4 py-2 rounded-md transition"
                >
                  <FaExternalLinkAlt /> Visit
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
