import React from 'react';
import { Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
 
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
      <style>{`
        .footer-name   { display: block; }
        .footer-contacts { margin-right: 150px; margin-bottom: 80px; align-items: flex-start; }
        .contact-icon  { width: 64px; height: 64px; }
        .contact-text  { font-size: 1.5rem; }
 
        @media (max-width: 767px) {
          .footer-name      { display: none !important; }
          .footer-top-row   { justify-content: center !important; }
          .footer-contacts  { margin-right: 0 !important; margin-bottom: 0 !important; align-items: center !important; width: 100%; }
          .contact-item     { justify-content: flex-start; width: 100%; max-width: 320px; }
          .contact-icon     { width: 48px !important; height: 48px !important; }
          .contact-text     { font-size: 0.95rem !important; }
          .footer-copyright { font-size: 0.7rem !important; }
        }
      `}</style>
 
      {/* TOP ROW: Name and Contacts */}
      <div className="footer-top-row flex flex-row items-center justify-between w-full flex-grow">
 
        {/* LEFT SIDE: Name — hidden on mobile */}
        <div className="footer-name flex flex-col items-start self-end">
          <h1
            className="uppercase tracking-tighter -ml-4"
            style={{
              fontSize: '13vw',
              lineHeight: '0.75',
              color: '#FFFFFF',
              fontFamily: 'var(--font-hypik), Hypik, sans-serif',
              fontWeight: 'normal'
            }}
          >
            fakhri
          </h1>
        </div>
 
        {/* RIGHT SIDE: Contact Stack */}
        <div
          className="footer-contacts flex flex-col ml-auto"
          style={{ gap: '20px', display: 'flex', flexDirection: 'column' }}
        >
          {contactLinks.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item flex flex-row items-center gap-4 group"
            >
              <div
                className="contact-icon bg-[#1E2A5E] flex items-center justify-center text-white group-hover:bg-[#2a3b82] transition-all flex-shrink-0"
                style={{ aspectRatio: '1/1' }}
              >
                {item.icon}
              </div>
              <span
                className="contact-text font-medium tracking-tight group-hover:text-gray-400 transition-colors"
                style={{ color: '#FFFFFF', fontFamily: 'Montserrat, sans-serif' }}
              >
                {item.text}
              </span>
            </a>
          ))}
        </div>
      </div>
 
      {/* BOTTOM ROW: Copyright */}
      <div className="w-full flex justify-center mt-10">
        <p
          className="footer-copyright text-sm font-light opacity-90 uppercase tracking-widest text-center"
          style={{ color: '#FFFFFF', fontFamily: 'Montserrat, sans-serif' }}
        >
          2026 Fakhri Athallah, All rights reserved
        </p>
      </div>
 
    </footer>
  );
}