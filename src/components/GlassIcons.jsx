import React from "react";
import { motion } from "framer-motion";
import TiltWrapper from "./TiltWrapper";
import ReactIcon from '../assets/icons/React.svg';
import JavaScriptIcon from '../assets/icons/JavaScript.svg';
import TypeScriptIcon from '../assets/icons/TypeScript.svg';
import NodeIcon from '../assets/icons/Node.js.svg';
import MongoDBIcon from '../assets/icons/MongoDB.svg';
import MySQLIcon from '../assets/icons/MySQL.svg';
import LinuxIcon from '../assets/icons/Linux.svg';
import JavaIcon from '../assets/icons/Java.svg';
import GitHubIcon from '../assets/icons/GitHub.svg';
import GitIcon from '../assets/icons/Git.svg';
import ExpressIcon from '../assets/icons/Express.svg';
import DockerIcon from '../assets/icons/Docker.svg';
import TailwindIcon from '../assets/icons/Tailwind CSS.svg';
import PythonIcon from '../assets/icons/Python.svg';
import CIcon from '../assets/icons/C.svg';
import FigmaIcon from '../assets/icons/Figma.svg';
import VSCodeIcon from '../assets/icons/VSCode.svg';
import ViteIcon from '../assets/icons/Vite.js.svg';
import NPMIcon from '../assets/icons/NPM.svg';
import AndroidIcon from '../assets/icons/Androidstudio.svg';
import ArduinoIcon from '../assets/icons/Arduino.svg';
import PostManIcon from '../assets/icons/Postman.svg';
import VercelIcon from '../assets/icons/Vercel.svg';
import N8NIcon from '../assets/icons/N8N.svg';

// ...import the rest as needed

// GlassIconGrid + ready-to-use GlassTechSection (24 items, 6 cols on desktop)
// - Default ready section: 6 columns × 4 rows (24 items)
// - Mobile friendly: 2 cols on smallest, 3 on small screens, 6 on md+
// - Medium icons and balanced spacing for portfolio use
// - Uses CSS variable ("--cols") to set desktop column count safely with Tailwind

const colorHex = {
  blue: "#3b82f6",
  purple: "#8b5cf6",
  red: "#fb7185",
  indigo: "#6366f1",
  yellow: "#f59e0b",
  green: "#34d399",
  pink: "#ec4899",
  orange: "#f97316",
  gray: "#9ca3af",
  black: "#000000",
};

const tech24 = [
  { id: "react", name: "React", color: "blue", icon: ReactIcon },
  { id: "js", name: "JavaScript", color: "yellow", icon: JavaScriptIcon },
  { id: "ts", name: "TypeScript", color: "indigo", icon: TypeScriptIcon },
  { id: "node", name: "Node.js", color: "green", icon: NodeIcon },
  { id: "mongo", name: "MongoDB", color: "green", icon: MongoDBIcon },
  { id: "mysql", name: "MySQL", color: "blue", icon: MySQLIcon },
  { id: "linux", name: "Linux", color: "indigo", icon: LinuxIcon },
  { id: "java", name: "Java", color: "red", icon: JavaIcon },
  { id: "github", name: "GitHub", color: "black", icon: GitHubIcon },
  { id: "git", name: "Git", color: "orange", icon: GitIcon },
  { id: "express", name: "Express", color: "black", icon: ExpressIcon },
  { id: "docker", name: "Docker", color: "blue", icon: DockerIcon },
  { id: "tailwind", name: "Tailwind", color: "indigo", icon: TailwindIcon },
  { id: "python", name: "Python", color: "green", icon: PythonIcon },
  { id: "c", name: "C", color: "blue", icon: CIcon },
  { id: "figma", name: "Figma", color: "purple", icon: FigmaIcon },
  { id: "vscode", name: "VSCode", color: "blue", icon: VSCodeIcon },
  { id: "vite", name: "Vite.js", color: "yellow", icon: ViteIcon },
  { id: "npm", name: "NPM", color: "red", icon: NPMIcon },
  { id: "android", name: "AndroidStudio", color: "white", icon: AndroidIcon },
  { id: "arduino", name: "Arduino", color: "green", icon: ArduinoIcon },
  { id: "postman", name: "Postman", color: "orange", icon: PostManIcon },
  { id: "vercel", name: "Vercel", color: "black", icon: VercelIcon },
  { id: "n8n", name: "N8N", color: "pink", icon: N8NIcon },
  // ...add the rest as needed
];

// TechCard: compact, glassy, with per-icon glow on hover
function TechCard({ item, index }) {
  const glow = (hex = "#ffffff") => `rgba(${parseInt(hex.slice(1, 3), 16)}, ${parseInt(hex.slice(3, 5), 16)}, ${parseInt(hex.slice(5, 7), 16)}, 0.55)`;
  const glowColor = glow(colorHex[item.color] || "#ffffff");

  return (
    <TiltWrapper>
      <motion.button
        key={item.id}
        aria-label={item.name}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.02, type: "spring", stiffness: 110, damping: 16 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="relative group focus:outline-none w-full flex justify-center"
        style={{ perspective: 700 }}
      >
        {/* subtle neutral shade behind the card to emphasize glass (not colorful) */}
        <div
          aria-hidden
          className="absolute -top-2 -left-2 w-20 h-20 md:w-24 md:h-24 rounded-2xl"
          style={{
            background: "radial-gradient(closest-side, rgba(255,255,255,0.02), rgba(0,0,0,0.55))",
            filter: "blur(10px)",
            zIndex: 0,
          }}
        />

        {/* glass card */}
        <motion.span
          className="relative w-20 h-20 md:w-24 md:h-24 rounded-2xl p-2 flex items-center justify-center backdrop-blur-[8px] border border-white/10 shadow-[0_8px_32px_rgba(2,6,23,0.25)] transition-all duration-200"
          style={{
            zIndex: 10,
            transformStyle: "preserve-3d",
            background: `linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.08) 100%)`,
            boxShadow: "0 4px 32px 0 rgba(31,38,135,0.18), 0 1.5px 8px 0 rgba(255,255,255,0.12) inset"
          }}
        >
          {/* glossy highlight */}
          <span
            className="absolute left-2 top-2 w-2/3 h-1/4 rounded-xl pointer-events-none"
            style={{
              background: "linear-gradient(120deg,rgba(255,255,255,0.45) 0%,rgba(255,255,255,0.08) 100%)",
              filter: "blur(2px)",
              opacity: 0.85,
            }}
          />
          <div className="flex flex-col items-center justify-center">
            {/* icon wrapper — smaller icon and hover glow */}
            <motion.div
              className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center bg-white/10 backdrop-blur-sm border border-white/10"
              whileHover={{ boxShadow: `0 6px 18px ${glowColor}, 0 0 10px ${glowColor}` }}
              transition={{ duration: 0.18 }}
            >
              <img src={item.icon} alt={item.name} className="w-10 h-10 md:w-12 md:h-12 object-contain" draggable="false" />
            </motion.div>
          </div>

          {/* inner soft stroke */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-2xl"
            style={{
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03), inset 0 -10px 30px rgba(0,0,0,0.5)",
              zIndex: 12,
            }}
          />
        </motion.span>

        {/* tooltip (moved closer, visible on hover/focus) */}
        <div
          className="absolute left-1/2 -translate-x-1/2 -bottom-8 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-all duration-150 pointer-events-none"
          style={{ zIndex: 20, transformOrigin: "center" }}
          aria-hidden
        >
          <div className="px-2.5 py-0.75 rounded-md text-sm font-medium text-white/95 bg-black/60 backdrop-blur-md border border-white/8">
            {item.name}
          </div>
        </div>
      </motion.button>
    </TiltWrapper>
  );
}

// Grid component (24 items — responsive)
export function GlassIconGrid({ tech = tech24, columns = 6, title = "Tech Stack" }) {
  return (
    <div className="w-full flex justify-center py-10 px-4 md:px-8">
      <div className="max-w-7xl w-full">
        <div
          className={
            "grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-12 place-items-center md:[grid-template-columns:repeat(var(--cols),minmax(0,1fr))]"
          }
          style={{ alignItems: "center", "--cols": columns }}
        >
          {tech.map((t, i) => (
            <TechCard key={t.id} item={t} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default GlassIconGrid;