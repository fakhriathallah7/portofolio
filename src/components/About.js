import { useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram, FaDownload } from "react-icons/fa";
 
export default function About() {
  const [hovered, setHovered] = useState(null);
  const [cvHovered, setCvHovered] = useState(false);
 
  const socialLinks = [
    { name: "Github",    icon: <FaGithub    size={28} style={{ color: 'black' }} />, id: "Github",    url: "https://github.com/fakhriathallah7" },
    { name: "LinkedIn",  icon: <FaLinkedin  size={28} style={{ color: 'black' }} />, id: "LinkedIn",  url: "https://linkedin.com/in/fakhriathallah007" },
    { name: "Instagram", icon: <FaInstagram size={28} style={{ color: 'black' }} />, id: "Instagram", url: "https://instagram.com/fakhriathallah7" },
  ];
 
  return (
    <section className="about-section flex w-full min-h-screen bg-white overflow-hidden font-montserrat">
      <style>{`
        @media (max-width: 767px) {
          .about-section {
            flex-direction: column !important;
            min-height: unset !important;
            overflow-x: hidden !important;
          }
 
          .about-left {
            width: 100% !important;
            min-height: unset !important;
            clip-path: none !important;
            -webkit-clip-path: none !important;
            background-color: #000 !important;
            padding: 40px 24px 32px !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            justify-content: center !important;
            box-sizing: border-box !important;
          }
 
          .about-photo {
            width: 70% !important;
            max-width: 240px !important;
            transform: none !important;
            margin-bottom: 24px !important;
            display: block !important;
            margin-left: auto !important;
            margin-right: auto !important;
          }
 
          .about-social-row {
            gap: 12px !important;
            justify-content: center !important;
            width: 100% !important;
          }
 
          .about-social-btn-wrap {
            width: 80px !important;
            height: 56px !important;
            clip-path: none !important;
            -webkit-clip-path: none !important;
            border-radius: 4px !important;
          }
 
          .about-right {
            width: 100% !important;
            padding: 32px 24px 80px 24px !important;
            background: #ffffff !important;
            box-sizing: border-box !important;
          }
 
          .about-right > div {
            max-width: 100% !important;
            width: 100% !important;
          }
 
          .about-title-hello { font-size: 1rem !important; }
          .about-title-name  { font-size: 1.4rem !important; margin-bottom: 16px !important; }
          .about-bio         { font-size: 0.95rem !important; line-height: 1.6 !important; }
 
          .about-cv-link {
            width: 100% !important;
            display: block !important;
          }
 
          .about-cv-btn {
            width: 100% !important;
            clip-path: none !important;
            -webkit-clip-path: none !important;
            border-radius: 4px !important;
            height: 56px !important;
            font-size: 14px !important;
            margin-top: 24px !important;
          }
        }
      `}</style>
 
      {/* LEFT: photo + social */}
      <div className="about-left w-[45%] min-h-screen about-main-shape flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
        <div className="flex flex-col items-center relative z-10">
          <img
            src="/Fakhri_2026-Photoroom.png"
            alt="Muhammad Fakhri Athallah"
            className="about-photo w-[80%] max-w-[400px] mb-10 grayscale"
            style={{ transform: 'translateY(-40px)' }}
          />
          <div className="about-social-row flex gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHovered(link.id)}
                onMouseLeave={() => setHovered(null)}
                className="about-social-btn-wrap about-social-btn text-black font-bold uppercase hover:bg-gray-200 transition-all flex items-center justify-center relative overflow-hidden"
                style={{ width: '160px', height: '60px', fontSize: '14px', textDecoration: 'none', color: 'black' }}
              >
                <div className={`absolute transition-all duration-300 ${hovered === link.id ? "opacity-0 scale-50" : "opacity-100 scale-100"}`}>
                  {link.icon}
                </div>
                <div
                  className={`absolute transition-all duration-300 ${hovered === link.id ? "opacity-100 scale-100" : "opacity-0 scale-150"}`}
                  style={{ color: 'black' }}
                >
                  {link.name}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
 
      {/* RIGHT: text + CV */}
      <div className="about-right w-[55%] flex flex-col justify-center pl-16 pr-12 lg:pl-24 bg-white">
        <div className="max-w-[800px]">
          <h1 className="about-title-hello text-xl font-bold text-black mb-0">Hello, i'm</h1>
          <h1 className="about-title-name text-4xl font-extrabold text-[#1a237e] mb-6">
            Muhammad Fakhri Athallah
          </h1>
          <p
            className="about-bio text-gray-800 font-medium"
            style={{ fontSize: '20px', lineHeight: '1.6' }}
          >
            A recent Informatics graduate from President University with a specialization in Artificial Intelligence. My expertise spans software development, web development, and user-centric digital design, I am a proven problem-solver with strong leadership and communication skills, dedicated to continuous learning and delivering high-quality, impactful projects.
          </p>
          <a href="/cv-fakhri.pdf" target="_blank" rel="noopener noreferrer" className="about-cv-link inline-block no-underline">
            <button
              onMouseEnter={() => setCvHovered(true)}
              onMouseLeave={() => setCvHovered(false)}
              className="about-cv-btn mt-10 font-bold transition-all flex items-center justify-center uppercase relative overflow-hidden"
              style={{
                width: '320px',
                height: '70px',
                fontSize: '16px',
                backgroundColor: '#000000',
                color: '#ffffff',
                clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0% 100%)',
                WebkitClipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0% 100%)',
                cursor: 'pointer',
              }}
            >
              <div className={`absolute transition-all duration-300 ${cvHovered ? "opacity-0 -translate-y-10" : "opacity-100 translate-y-0"}`}>
                View & Download CV
              </div>
              <div className={`absolute transition-all duration-300 ${cvHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                <FaDownload size={24} style={{ color: '#ffffff' }} />
              </div>
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}