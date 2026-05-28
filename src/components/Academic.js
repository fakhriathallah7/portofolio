import React from 'react';
 
export default function Academic() {
  const educationData = [
    {
      institution: "President University",
      degree: "Bachelor Degree",
      major: "Informatics - AI Concentration",
      location: "Jababeka, Cikarang Utara",
      period: "Sep 2022 - Dec 2025",
      logo: "/pu-png.png"
    },
    {
      institution: "SMK Ananda Mitra Industri",
      degree: "Vocational High School Diploma",
      major: "Automotive Body Tech",
      location: "Cikarang, Bekasi",
      period: "Jun 2018 - Jun 2021",
      logo: "/ami-png.png"
    }
  ];
 
  // Icon toga yang lebih jelas — papan mortarboard
  const GraduationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#111111" style={{width:'22px',height:'22px'}}>
      <path d="M11.7 2.805a.75.75 0 0 1 .6 0A60.65 60.65 0 0 1 22.83 8.72a.75.75 0 0 1-.231 1.337 49.948 49.948 0 0 0-9.902 3.912l-.003.002c-.114.06-.227.119-.34.18a.75.75 0 0 1-.707 0A50.88 50.88 0 0 0 7.5 12.173v-.224c0-.131.067-.248.172-.311a54.615 54.615 0 0 1 4.653-2.52.75.75 0 0 0-.65-1.352 56.123 56.123 0 0 0-4.78 2.589 1.858 1.858 0 0 0-.859 1.228 49.803 49.803 0 0 0-4.634-1.527.75.75 0 0 1-.231-1.337A60.653 60.653 0 0 1 11.7 2.805Z" />
      <path d="M13.06 15.473a48.45 48.45 0 0 1 7.666-3.282c.134 1.414.22 2.843.255 4.284a.75.75 0 0 1-.46.711 47.87 47.87 0 0 0-8.105 4.342.75.75 0 0 1-.832 0 47.87 47.87 0 0 0-8.104-4.342.75.75 0 0 1-.461-.71c.035-1.442.121-2.87.255-4.286A48.4 48.4 0 0 1 6 13.18v1.27a1.5 1.5 0 0 0-.14 2.508c-.09.38-.222.753-.397 1.11.452.213.901.434 1.346.66a6.727 6.727 0 0 0 .551-1.607 1.5 1.5 0 0 0 .14-2.67v-.645a48.549 48.549 0 0 1 5.5 2.257Z" />
    </svg>
  );
 
  const LocationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{width:'13px',height:'13px',flexShrink:0}}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
    </svg>
  );
 
  return (
    <section id="academic" className="py-20 px-4 w-full min-h-screen bg-[#f5f5f0] select-none overflow-hidden" style={{fontFamily:'Montserrat, sans-serif'}}>
      <style>{`
        .acad-desktop { display: flex; }
        .acad-mobile  { display: none; }
 
        @media (max-width: 767px) {
          .acad-desktop { display: none !important; }
          .acad-mobile  { display: flex !important; }
          .acad-line { left: 40px !important; transform: none !important; }
          .acad-dot  { left: 40px !important; transform: translateX(-50%) !important; }
          .acad-timeline-row { min-height: unset !important; margin-bottom: 48px !important; }
        }
      `}</style>
 
      {/* HEADER — tanpa garis biru & tanpa subtitle */}
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-5xl font-medium text-[#1e293b] tracking-tight">
          Academic Journey
        </h2>
      </div>
 
      {/* TIMELINE */}
      <div style={{position:'relative', maxWidth:'1152px', margin:'0 auto'}}>
 
        {/* Garis vertikal hitam — pakai inline style penuh agar pasti muncul */}
        <div
          className="acad-line"
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: '2px',
            backgroundColor: '#111111',
            transform: 'translateX(-50%)',
            zIndex: 1,
          }}
        />
 
        <div style={{display:'flex', flexDirection:'column'}}>
          {educationData.map((edu, index) => {
            const isEven = index % 2 === 0;
 
            return (
              <div
                key={index}
                className="acad-timeline-row"
                style={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  width: '100%',
                  minHeight: '220px',
                  marginBottom: '60px',
                }}
              >
                {/* Bulatan timeline */}
                <div
                  className="acad-dot"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: '#fff',
                    border: '1.5px solid #aaaaaa',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 30,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                  }}
                >
                  <GraduationIcon />
                </div>
 
                {/* ── DESKTOP KIRI ── */}
                <div className="acad-desktop" style={{width:'50%', paddingRight:'60px', justifyContent:'flex-end', alignItems:'center'}}>
                  {isEven ? (
                    <div style={{display:'flex', alignItems:'center', gap:'28px', position:'relative', maxWidth:'520px', paddingRight:'20px'}}>
                      <div style={{width:'100px', height:'100px', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden'}}>
                        <img src={edu.logo} alt={edu.institution} style={{maxWidth:'100%', maxHeight:'100%', objectFit:'contain'}} />
                      </div>
                      <div>
                        <h3 style={{fontSize:'26px', fontWeight:600, color:'#0f172a', lineHeight:1.3, margin:0}}>{edu.institution}</h3>
                        <p style={{fontSize:'15px', color:'#9ca3af', marginTop:'4px', fontWeight:400}}>{edu.degree}</p>
                        <p style={{fontSize:'15px', color:'#4b5563', marginTop:'6px', fontWeight:500}}>{edu.major}</p>
                        <div style={{display:'flex', alignItems:'center', gap:'4px', fontSize:'13px', color:'#9ca3af', marginTop:'10px', fontWeight:500}}>
                          <LocationIcon />
                          <span>{edu.location}</span>
                        </div>
                      </div>
                      <div style={{position:'absolute', right:'-10px', top:'50%', transform:'translateY(-50%)', width:0, height:0, borderTop:'6px solid transparent', borderBottom:'6px solid transparent', borderLeft:'8px solid #111'}} />
                    </div>
                  ) : (
                    <span style={{fontSize:'15px', fontWeight:500, color:'#9ca3af', letterSpacing:'0.05em'}}>{edu.period}</span>
                  )}
                </div>
 
                {/* ── DESKTOP KANAN ── */}
                <div className="acad-desktop" style={{width:'50%', paddingLeft:'60px', justifyContent:'flex-start', alignItems:'center'}}>
                  {!isEven ? (
                    <div style={{display:'flex', alignItems:'center', gap:'28px', position:'relative', maxWidth:'520px', paddingLeft:'20px'}}>
                      <div style={{position:'absolute', left:'-10px', top:'50%', transform:'translateY(-50%)', width:0, height:0, borderTop:'6px solid transparent', borderBottom:'6px solid transparent', borderRight:'8px solid #111'}} />
                      <div style={{width:'100px', height:'100px', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden'}}>
                        <img src={edu.logo} alt={edu.institution} style={{maxWidth:'100%', maxHeight:'100%', objectFit:'contain'}} />
                      </div>
                      <div>
                        <h3 style={{fontSize:'26px', fontWeight:600, color:'#0f172a', lineHeight:1.3, margin:0}}>{edu.institution}</h3>
                        <p style={{fontSize:'15px', color:'#9ca3af', marginTop:'4px', fontWeight:400}}>{edu.degree}</p>
                        <p style={{fontSize:'15px', color:'#4b5563', marginTop:'6px', fontWeight:500}}>{edu.major}</p>
                        <div style={{display:'flex', alignItems:'center', gap:'4px', fontSize:'13px', color:'#9ca3af', marginTop:'10px', fontWeight:500}}>
                          <LocationIcon />
                          <span>{edu.location}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <span style={{fontSize:'15px', fontWeight:500, color:'#9ca3af', letterSpacing:'0.05em'}}>{edu.period}</span>
                  )}
                </div>
 
                {/* ── MOBILE ── */}
                <div
                  className="acad-mobile"
                  style={{width:'100%', paddingLeft:'80px', paddingRight:'16px', flexDirection:'column', alignItems:'flex-start', position:'relative'}}
                >
                  <div style={{position:'absolute', left: '60px', top: '16px', width:0, height:0, borderTop:'5px solid transparent', borderBottom:'5px solid transparent', borderRight:'6px solid #111'}} />
                  <div style={{width:'56px', height:'56px', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden', marginBottom:'12px', flexShrink:0}}>
                    <img src={edu.logo} alt={edu.institution} style={{maxWidth:'100%', maxHeight:'100%', objectFit:'contain'}} />
                  </div>
                  <h3 style={{fontSize:'17px', fontWeight:600, color:'#0f172a', lineHeight:1.3, margin:0}}>{edu.institution}</h3>
                  <p style={{fontSize:'12px', color:'#9ca3af', marginTop:'2px', fontWeight:400}}>{edu.degree}</p>
                  <p style={{fontSize:'12px', color:'#4b5563', marginTop:'4px', fontWeight:500}}>{edu.major}</p>
                  <div style={{display:'flex', alignItems:'center', gap:'4px', fontSize:'11px', color:'#9ca3af', marginTop:'8px', fontWeight:500}}>
                    <LocationIcon />
                    <span>{edu.location}</span>
                  </div>
                  <span style={{fontSize:'12px', fontWeight:500, color:'#9ca3af', marginTop:'10px', display:'block'}}>{edu.period}</span>
                </div>
 
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}