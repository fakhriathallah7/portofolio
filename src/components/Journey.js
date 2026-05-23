import React, { useState } from 'react';

export default function Journey() {
  // State to track which side is currently being hovered ('left', 'right', or null)
  const [hoveredSide, setHoveredSide] = useState(null);

  const academicData = [
    {
      school: "President University",
      focus: "Computer Science, Artificial Intelligence",
      year: "2022 - 2025",
    },
    {
      school: "SMK ANANDA MITRA INDUSTRI",
      focus: "Automotive Body Tech",
      year: "2018 - 2021",
    }
  ];

  const careerData = [
    {
      company: "PT. Cikarang Perkasa Manufacturing",
      role: "Front-end Developer",
      year: "2024 - 2025",
    },
    {
      company: "PT. Avex Somagede Manufacturing",
      role: "AI Engineer & Front-End Developer",
      year: "2025 - 2025",
    }
  ];

  return (
    <section id="journey" className="relative flex w-full min-h-screen font-montserrat overflow-hidden bg-[#f5f5f0]">
      
      {/* LEFT SIDE: Academic Journey */}
      <div 
        className={`w-1/2 flex flex-col justify-center min-h-screen transition-all duration-500 ease-in-out ${
          hoveredSide === 'right' ? 'blur-[8px] opacity-40 scale-[0.98]' : 'blur-0 opacity-100 scale-100'
        }`}
        onMouseEnter={() => setHoveredSide('left')}
        onMouseLeave={() => setHoveredSide(null)}
      >
        <div className="w-full max-w-2xl flex flex-col items-start ml-[25%]">
          <h1 className="italic text-5xl font-light mb-20 text-black tracking-tighter">
            Academic journey
          </h1>
          
          <div className="space-y-16 w-full"> 
            {academicData.map((item, index) => (
              <div key={index} className="flex items-center w-full cursor-default"> 
                <div 
                  className="flex items-center justify-center flex-shrink-0 mr-15" 
                  style={{ width: '100px', height: '100px' }}
                >
                  <img 
                    src={index === 0 ? "/pu-png.png" : "/ami-png.png"} 
                    alt={item.school} 
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex flex-col justify-center min-w-[300px]">
                  <h3 className="font-extrabold uppercase leading-none mb-3 text-black tracking-tight" style={{ fontSize: '24px' }}>
                    {item.school}
                  </h3>
                  <p className="text-gray-800 font-semibold leading-snug" style={{ fontSize: '19px' }}>
                    {item.focus}
                  </p>
                  <p className="text-gray-400 mt-2 font-medium" style={{ fontSize: '16px' }}>
                    {item.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: Career Journey */}
      <div 
        className={`w-1/2 flex flex-col justify-center min-h-screen transition-all duration-500 ease-in-out ${
          hoveredSide === 'left' ? 'blur-[8px] opacity-40 scale-[0.98]' : 'blur-0 opacity-100 scale-100'
        }`}
        onMouseEnter={() => setHoveredSide('right')}
        onMouseLeave={() => setHoveredSide(null)}
      >
        <div className="w-full max-w-2xl flex flex-col items-start ml-[15%]">
          <h2 className="italic text-5xl font-light mb-20 text-black tracking-tighter">
            Career journey
          </h2>
          
          <div className="space-y-16 w-full"> 
            {careerData.map((item, index) => (
              <div key={index} className="flex items-center w-full cursor-default"> 
                <div 
                  className="flex items-center justify-center flex-shrink-0 mr-15" 
                  style={{ width: '100px', height: '100px' }}
                >
                  <img 
                    src={index === 0 ? "/cikarang-logo.png" : "/avex-logo.png"} 
                    alt={item.company} 
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex flex-col justify-center min-w-[300px]">
                  <h3 className="font-extrabold uppercase leading-none mb-3 text-black tracking-tight" style={{ fontSize: '24px' }}>
                    {item.company}
                  </h3>
                  <p className="text-gray-800 font-semibold leading-snug" style={{ fontSize: '19px' }}>
                    {item.role}
                  </p>
                  <p className="text-gray-400 mt-2 font-medium" style={{ fontSize: '16px' }}>
                    {item.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}