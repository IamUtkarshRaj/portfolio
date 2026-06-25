import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function GlassNavbar() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["Home", "About", "Skills", "Work", "Contact"];

  // Scroll to section
  const handleScrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId.toLowerCase());
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Resume download/preview
  const handleResumeClick = () => {
    const resumeUrl = "/Resume.pdf"; // <-- change path to your file
    window.open(resumeUrl, "_blank"); // opens in new tab (browser preview)
    // If you want forced download, uncomment below and comment out window.open:
    const link = document.createElement("a");
    link.href = resumeUrl;
    link.download = "UtkarshRaj_Resume.pdf";
    link.click();
  };

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-4 py-2 flex items-center justify-between shadow-[0_0_25px_rgba(255,255,255,0.15)] w-[90%] max-w-5xl">
      {/* Left Side - Name */}
      <div className="flex items-center pl-4 text-white font-semibold text-lg whitespace-nowrap gap-2">
        <img src="/lg.png" alt="Logo" className="w-9 h-9 object-contain" />
        Utkarsh Raj
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-1">
        {links.map((item) => (
          <button
            key={item}
            onClick={() => {
              setActive(item);
              handleScrollToSection(item);
            }}
            className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 overflow-hidden
              ${active === item ? "text-white" : "text-white/80 hover:text-white"}`}
          >
            {active === item && (
              <span className="absolute inset-0 bg-gradient-to-r from-white/20 via-white/40 to-white/20 animate-[liquid_3s_infinite] rounded-full blur-lg" />
            )}
            <span className="relative z-10">{item}</span>
          </button>
        ))}
        <button
          onClick={handleResumeClick}
          className="relative ml-2 px-4 py-2 text-sm font-medium text-white rounded-full border border-white/30 shadow-inner overflow-hidden transition-all duration-300 bg-white/10 hover:bg-white/20"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-white/30 via-white/50 to-white/30 animate-[liquid_4s_infinite] rounded-full blur-lg" />
          <span className="relative z-10">My Resume</span>
        </button>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden pr-4 text-white text-2xl cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FiX /> : <FiMenu />}
      </div>

      {/* Right Side - Profile Image */}
      <div className="hidden md:flex items-center pr-4">
        <img
          src="/Profile.png"
          alt="Utkarsh Raj"
          className="w-8 h-8 rounded-full object-cover border border-white/30 shadow-md"
        />
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="absolute top-full mt-2 left-0 w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg p-4 flex flex-col items-center space-y-2 md:hidden">
          {links.map((item) => (
            <button
              key={item}
              onClick={() => {
                setActive(item);
                setMenuOpen(false);
                handleScrollToSection(item);
              }}
              className={`w-full text-center px-4 py-2 text-sm font-medium rounded-full transition-all duration-300
                ${active === item ? "text-white bg-white/20" : "text-white/80 hover:text-white hover:bg-white/10"}`}
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => {
              setMenuOpen(false);
              handleResumeClick();
            }}
            className="w-full text-center px-4 py-2 text-sm font-medium text-white rounded-full border border-white/30 shadow-inner transition-all duration-300 bg-white/10 hover:bg-white/20"
          >
            My Resume
          </button>
          <img
            src="/Profile.png"
            alt="Utkarsh Raj"
            className="w-10 h-10 rounded-full object-cover border border-white/30 shadow-md mt-2"
          />
        </div>
      )}
    </nav>
  );
}
