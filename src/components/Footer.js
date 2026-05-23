import React from 'react';
import { Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react'; // Importing icons

export default function Footer() {
  const contactLinks = [
    { icon: <MessageCircle size={28} color="#FFFFFF" />, text: '0813-1262-6149', link: 'https://wa.me/6281312626149' },
    { icon: <Instagram size={28} color="#FFFFFF" />, text: '@fakhriathallah7', link: 'https://instagram.com/fakhriathallah7' },
    { icon: <Linkedin size={28} color="#FFFFFF" />, text: 'www.linkedin.com/in/fakhriathallah007', link: 'https://linkedin.com/in/fakhriathallah007' },
    { icon: <Mail size={28} color="#FFFFFF" />, text: '@fakhriathallah007@gmail.com', link: 'mailto:fakhriathallah007@gmail.com' },
  ];

  return (
    <footer id="footer"
      className="w-full px-10 pt-20 pb-6 flex flex-col justify-between min-h-[40vh]"
      style={{ backgroundColor: '#000000' }} 
    >
      
      {/* TOP ROW: Name and Contacts */}
      <div className="flex flex-row items-center justify-between w-full flex-grow">
        
        {/* LEFT SIDE: Name */}
        <div className="flex flex-col items-start self-end">
          <h1 
            className="uppercase tracking-tighter -ml-4"
            style={{ 
              fontSize: '13vw', 
              lineHeight: '0.75',
              color: '#FFFFFF',
              fontFamily: 'Hypik, sans-serif',
              fontWeight: 'normal'
            }}
          >
            fakhri
          </h1>
        </div>

        {/* RIGHT SIDE: Contact Stack */}
        <div 
          className="flex flex-col mb-20 ml-auto" 
          style={{ 
            marginRight: '150px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px' 
          }} 
        > 
          {contactLinks.map((item, index) => (
            <a 
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-row items-center gap-8 group"
            >
              {/* SQUARE BLUE BUTTON WITH WHITE ICON */}
              <div 
                className="bg-[#1E2A5E] flex items-center justify-center text-white group-hover:bg-[#2a3b82] transition-all"
                style={{ width: '64px', height: '64px', flexShrink: 0, aspectRatio: '1/1' }}
              >
                {item.icon}
              </div>
              
              <span 
                className="text-2xl font-medium tracking-tight group-hover:text-gray-400 transition-colors"
                style={{ color: '#FFFFFF', fontFamily: 'Montserrat, sans-serif' }}
              >
                {item.text}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* BOTTOM ROW: Completely clean and centered at the very bottom */}
      <div className="w-full flex justify-center mt-10">
        <p 
          className="text-sm font-light opacity-90 uppercase tracking-widest text-center"
          style={{ color: '#FFFFFF', fontFamily: 'Montserrat, sans-serif' }} 
        >
          2026 Fakhri Athallah, All rights reserved
        </p>
      </div>

    </footer>
  );
}