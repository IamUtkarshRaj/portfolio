import React from "react";
import Glassicons from "../components/GlassIcons.jsx";

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-black">
      <div className="max-w-4xl mx-auto text-center mb-2">
        <h2 className="text-4xl sm:text-5xl font-raleway font-bold text-white mb-4 ">
          Skills & Technologies
        </h2>
        <p className="text-gray-300 text-lg">
          Here are some of the&nbsp;
          <span className="text-transparent italic bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 font-raleway font-extrabold">
            technologies&nbsp;
          </span>
          and&nbsp;
          <span className="text-transparent italic bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 font-raleway font-extrabold">
            tools&nbsp;
          </span>
          I work with regularly. I love learning new things and always strive to stay up-to-date!
        </p>
      </div>
      <div className="max-w-7xl mx-auto px-4">
        <Glassicons />
      </div>
    </section>
  );
};

export default Skills;