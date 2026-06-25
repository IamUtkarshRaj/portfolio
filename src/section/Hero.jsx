import React from 'react'
import Orb from '../components/Orb.jsx';
import StarBorder from '../components/StarBorder.jsx';


const Hero = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden" id='home'>
      {/* Background Orb */}
      <div className="absolute inset-0 z-0">
        <Orb />
      </div>
      {/* Content above background */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full pointer-events-none" style={{ transform: 'translateY(-12%)' }}>
        <div className="w-full mx-auto flex flex-col sm:mt-36 mt-20 gap-6 text-center px-6">
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight font-poppins">
            Transforming ideas into smooth <br />
            <span className="font-playfair text-gray-200">
              scalable and stunning&nbsp;
            </span>
            <span className="text-transparent italic bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 font-raleway font-extrabold">
              web apps
            </span>{" "}
          </h1>

          {/* Subline */}
          <p className="sm:text-2xl text-lg font-medium text-gray-300 font-poppins mt-6">
            Hello, I’m <span className="text-white font-semibold">Utkarsh Raj</span>{" "}
            <span className="inline-block waving-hand">👋</span> a Software Developer
          </p>
        </div>
        {/* Button Row */}
        <div className="flex flex-row gap-6 mt-14 pointer-events-auto">
          <button
            id="projects-btn"
            className="relative rounded-[20px] bg-white text-black text-[16px] py-[16px] px-[26px] mr-[25px] font-bold shadow-lg flex items-center justify-center gap-2 group"
            onClick={() => {
              const section = document.getElementById('work');
              if (section) section.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z" />
              </svg>
              Projects
            </span>
          </button>
          <StarBorder
            id="connect-btn"
            onClick={() => {
              const section = document.getElementById('contact');
              if (section) section.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Let's Connect
          </StarBorder>
        </div>
      </div>
    </section>
  )
}

export default Hero