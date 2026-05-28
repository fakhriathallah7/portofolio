'use client';
 
import { useEffect, useState } from 'react';
 
const navItems = [
  { href: '#hero',     label: 'Home',       icon: 'ti-home-2'    },
  { href: '#academic',  label: 'Experience', icon: 'ti-briefcase' },
  { href: '#projects', label: 'Projects',   icon: 'ti-code'      },
  { href: '#footer',   label: 'Contact',    icon: 'ti-mail'      },
];
 
export default function Navbar() {
  const [activeIndex, setActiveIndex] = useState(0);
 
  useEffect(() => {
    const sectionIds = ['hero', 'journey', 'projects', 'footer'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sectionIds.indexOf(entry.target.id);
            if (idx !== -1) setActiveIndex(idx);
          }
        });
      },
      { threshold: 0.5 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id); 
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
 
  return (
    <>
      <style>{`
        .desktop-nav { display: flex; }
        .mobile-nav  { display: none; }
 
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-nav  { display: flex !important; }
        }
      `}</style>
 
      {/* ── DESKTOP: persis seperti aslinya ── */}
      <nav className="desktop-nav fixed top-0 w-full z-[100] justify-center pt-0">
        <div className="nav-trapezoid shadow-2xl">
          <div
            className="flex gap-[60px] items-center"
            style={{ fontFamily: 'var(--font-anton)' }}
          >
            <a href="#hero" className="text-[18px] uppercase tracking-[0.15em] text-white no-underline hover:text-gray-400 transition-all">
              Home
            </a>
            <a href="#academic" className="text-[18px] uppercase tracking-[0.15em] text-white no-underline hover:text-gray-400 transition-all">
              Experience
            </a>
            <a href="#projects" className="text-[18px] uppercase tracking-[0.15em] text-white no-underline hover:text-gray-400 transition-all">
              Projects
            </a>
            <a href="#footer" className="text-[18px] uppercase tracking-[0.15em] text-white no-underline hover:text-gray-400 transition-all">
              Contacts
            </a>
          </div>
        </div>
      </nav>
 
      {/* ── MOBILE: pill di bawah ── */}
      <nav
        className="mobile-nav"
        style={{
          position: 'fixed',
          bottom: '32px',
          left: '0',
          right: '0',
          zIndex: 100,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#1a1a1a',
            borderRadius: '9999px',
            padding: '8px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
          }}
        >
          {/* Sliding indicator */}
          <div
            style={{
              position: 'absolute',
              top: '8px',
              left: '8px',
              width: '48px',
              height: '48px',
              backgroundColor: '#e0e0e0',
              borderRadius: '50%',
              zIndex: 0,
              transform: 'translateX(' + (activeIndex * 56) + 'px)',
              transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          />
 
          {navItems.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              aria-label={item.label}
              onClick={() => setActiveIndex(idx)}
              style={{
                position: 'relative',
                zIndex: 1,
                width: '48px',
                height: '48px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                textDecoration: 'none',
                color: activeIndex === idx ? '#111111' : '#777777',
                transition: 'color 0.2s ease',
                fontSize: '20px',
                margin: '0 4px',
              }}
            >
              <i className={'ti ' + item.icon} aria-hidden="true" />
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}