export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-[100] flex justify-center pt-0">
      <div className="nav-trapezoid shadow-2xl">
        <div 
          className="flex gap-[60px] items-center" 
          style={{ fontFamily: 'var(--font-anton)' }}
        >
          {/* Linked to IDs */}
          <a href="#hero" className="text-[18px] uppercase tracking-[0.15em] text-white no-underline hover:text-gray-400 transition-all">
            Home
          </a>
          <a href="#journey" className="text-[18px] uppercase tracking-[0.15em] text-white no-underline hover:text-gray-400 transition-all">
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
  );
}