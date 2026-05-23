import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // ADD NEW PROJECTS HERE
  const projects = [
    {
      id: "01",
      name: "Eye of Rah",
      description: "A specialized software project focused on visual data and front-end excellence. Built with React and Framer Motion.",
      github: "https://github.com/fakhriathallah7/Eyeofrah",
      demo: "#",
      image: "/p1.png" 
    },
    {
      id: "02",
      name: "GymBro",
      description: "A fitness-focused AI powered application designed to detect Gym equipment usage and manage workout routines with a clean UI.",
      github: "https://github.com/fakhriathallah7/GymBro",
      demo: "#",
      image: "/p2.jpeg" 
    },
    {
      id: "03",
      name: "Lair (on-progress)", 
      description: "Lair is what to be planned as a Social media platform prototype that aims to give the user the ability to send and read messages from other users, its powered by PostgreSQL and the improvement is still in progress.",
      github: "", // Left blank so the button hides automatically
      demo: "#",
      image: "/p3.png" 
    }
  ];

  const nextProject = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const prevProject = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const currentProject = projects[currentIndex];

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction > 0 ? -100 : 100,
      opacity: 0
    })
  };

  // Tooltip Component: Fixed with explicit background, display block, and text styling
  const Tooltip = ({ text }) => (
    <div 
      className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap z-50 shadow-xl flex items-center justify-center"
      style={{ backgroundColor: '#000000', display: 'block' }}
    >
      <span className="text-white text-xs font-bold uppercase tracking-wider block" style={{ color: '#ffffff' }}>
        {text}
      </span>
      {/* Little arrow at the bottom of the bubble */}
      <div 
        className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent"
        style={{ borderTopColor: '#000000' }}
      ></div>
    </div>
  );

  return (
    <section id="projects" className="w-full min-h-screen bg-[#f5f5f0] font-montserrat flex flex-col items-center justify-center py-20 overflow-hidden">
      
      <h2 className="text-5xl italic font-medium mb-32 text-black tracking-tight">
        Projects
      </h2>

      <div className="w-full max-w-[1400px] px-10 flex flex-col">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.4 }
            }}
            className="w-full flex flex-col"
          >
            <div className="flex flex-row justify-between items-start w-full">
              <div className="flex flex-col w-1/2">
                <div className="flex items-center gap-8 mb-8">
                  <span className="text-[120px] font-black leading-none text-black">
                    {currentProject.id}
                  </span>
                  <h3 className="text-6xl italic font-bold text-black tracking-tighter">
                    {currentProject.name}
                  </h3>
                </div>
                
                <p className="text-black text-xl font-medium leading-relaxed max-w-lg ml-2">
                  {currentProject.description}
                </p>
              </div>

              <div className="w-[700px] h-[400px] bg-[#D9D9D9] border border-gray-300 rounded-sm overflow-hidden">
                 <img 
                  src={currentProject.image} 
                  alt={currentProject.name} 
                  className="w-full h-full object-cover shadow-inner"
                 />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-row justify-between items-center w-full mt-20">
          <div className="flex items-center">
            {/* Github Button with Tooltip - Only renders if there is a github link */}
            {currentProject.github && (
              <div className="group relative">
                <Tooltip text="Github Repository" />
                <a 
                  href={currentProject.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-[#1E2A5E] flex items-center justify-center text-white cursor-pointer hover:bg-[#2a3a7a] transition-all"
                  style={{ width: '64px', height: '64px', marginRight: '5px' }}
                >
                  <FaGithub size={24} style={{ color: 'white' }} />
                </a>
              </div>
            )}

            {/* Demo Link Button Commented Out for Now
            <div className="group relative">
              <Tooltip text="Live Demo" />
              <a 
                href={currentProject.demo} 
                target="_blank" 
                rel="noreferrer"
                className="bg-[#1E2A5E] flex items-center justify-center text-white cursor-pointer hover:bg-[#2a3a7a] transition-all"
                style={{ width: '64px', height: '64px' }}
              >
                <FaExternalLinkAlt size={20} style={{ color: 'white' }} />
              </a>
            </div>
            */}
          </div>

          <div className="flex items-center">
            {/* Prev Button with Tooltip */}
            <div className="group relative">
              <Tooltip text="Previous" />
              <div 
                onClick={prevProject}
                className="bg-[#1E2A5E] flex items-center justify-center text-white cursor-pointer hover:bg-[#2a3a7a] transition-all active:scale-95"
                style={{ width: '64px', height: '64px', marginRight: '5px' }}
              >
                <FaChevronLeft size={24} style={{ color: 'white' }} />
              </div>
            </div>

            {/* Next Button with Tooltip */}
            <div className="group relative">
              <Tooltip text="Next" />
              <div 
                onClick={nextProject}
                className="bg-[#1E2A5E] flex items-center justify-center text-white cursor-pointer hover:bg-[#2a3a7a] transition-all active:scale-95"
                style={{ width: '64px', height: '64px' }}
              >
                <FaChevronRight size={24} style={{ color: 'white' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}