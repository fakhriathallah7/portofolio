import React from 'react';
import { IconContext } from "react-icons";
import { 
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, 
  SiNodedotjs, SiPostgresql, SiMongodb, SiPython,
  SiFlask, SiNumpy, SiGit, SiGithub, 
  SiOpencv, SiFigma, SiGooglegemini, SiDocker, SiTensorflow,
  SiJavascript, SiFlutter 
} from 'react-icons/si';

export default function TechStack() {
  const techs = [
    { icon: <SiJavascript />, name: "JavaScript" },
    { icon: <SiReact />, name: "React" },
    { icon: <SiNextdotjs />, name: "Next.js" },
    { icon: <SiTypescript />, name: "TypeScript" },
    { icon: <SiTailwindcss />, name: "Tailwind" },
    { icon: <SiFlutter />, name: "Flutter" },
    { icon: <SiPython />, name: "Python" },
    { icon: <SiFlask />, name: "Flask" },
    { icon: <SiTensorflow />, name: "TensorFlow" },
    { icon: <SiOpencv />, name: "OpenCV" },
    { icon: <SiGooglegemini />, name: "Gemini" },
    { icon: <SiNodedotjs />, name: "Node.js" },
    { icon: <SiDocker />, name: "Docker" },
    { icon: <SiPostgresql />, name: "PostgreSQL" },
    { icon: <SiMongodb />, name: "MongoDB" },
    { icon: <SiGit />, name: "Git" },
    { icon: <SiFigma />, name: "Figma" },
  ];

  const doubledTechs = [...techs, ...techs];

  return (
    <section className="w-full bg-[#f5f5f0] py-32 overflow-hidden font-montserrat">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-tech {
          animation: scroll 30s linear infinite;
        }
      `}} />

      <div className="flex overflow-hidden">
        <div className="flex animate-scroll-tech whitespace-nowrap gap-10">
          {doubledTechs.map((tech, index) => (
            <div 
              key={index}
              style={{ width: '120px', height: '120px' }}
              className="flex-shrink-0 bg-[#223268] flex flex-col items-center justify-end pb-4 rounded-2xl shadow-lg border border-white/10"
            >
              {/* THE ICON */}
              <div 
                className="flex items-center justify-center flex-1"
                style={{ fontSize: '60px' }} 
              >
                <IconContext.Provider value={{ color: "white" }}>
                  {tech.icon}
                </IconContext.Provider>
              </div>

              {/* THE LABEL: Inline style added to override stubborn global CSS */}
              <span 
                className="text-[10px] font-black uppercase tracking-widest text-center leading-none"
                style={{ color: '#ffffff', fill: '#ffffff' }}
              >
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}