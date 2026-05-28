import React from 'react';
 
export default function Career() {
  const careerData = [
    {
      company: "PT. Avex Somagede Manufacturing",
      role: "AI Engineer & Front-End Developer",
      division: "AI & Web Development Division",
      type: "Internship",
      period: "Jan 2025 - Apr 2025",
      location: "Cikarang, Bekasi",
      logo: "/avex-logo.png"
    },
    {
      company: "PT. Cikarang Perkasa Manufacturing",
      role: "Front-end Developer",
      division: "IT Development Division",
      type: "Internship",
      period: "Sept 2024 - Jan 2025",
      location: "Cikarang, Bekasi",
      logo: "/cikarang-logo.png"
    }
  ];
 
  const BriefcaseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width:'14px', height:'14px', flexShrink:0}}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 .621-.504 1.125-1.125 1.125H4.875c-.621 0-1.125-.504-1.125-1.125v-4.25m16.5 0a2.25 2.25 0 0 0-2.25-2.25H4.875a2.25 2.25 0 0 0-2.25 2.25m16.5 0V7.125c0-.621-.504-1.125-1.125-1.125H4.875c-.621 0-1.125.504-1.125 1.125V14.15" />
    </svg>
  );
 
  const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width:'14px', height:'14px', flexShrink:0}}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
    </svg>
  );
 
  return (
    <section id="career" className="w-full min-h-screen bg-[#f5f5f0] py-20 px-6 select-none" style={{fontFamily:'Montserrat, sans-serif'}}>
      <style>{`
        .career-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
          max-width: 1100px;
          margin: 0 auto;
        }
 
        @media (max-width: 767px) {
          .career-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
        }
      `}</style>
 
      {/* HEADER */}
      <div style={{textAlign:'center', marginBottom:'64px'}}>
        <h2 style={{fontSize:'clamp(28px, 5vw, 48px)', fontWeight:700, color:'#000', position:'relative', display:'inline-block', paddingBottom:'12px'}}>
          Professional Experience
          <span style={{
            position:'absolute', bottom:0, left:'50%', transform:'translateX(-50%)',
            width:'64px', height:'3px', backgroundColor:'#1e3a8a', borderRadius:'2px',
            display:'block'
          }}/>
        </h2>
      </div>
 
      {/* CARDS GRID */}
      <div className="career-grid">
        {careerData.map((item, index) => (
          <div
            key={index}
            style={{
              backgroundColor: '#fff',
              borderRadius: '16px',
              padding: '28px',
              boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
              border: '1px solid #e5e7eb',
              display: 'flex',
              flexDirection: 'column',
              gap: '0',
              position: 'relative',
            }}
          >
            {/* Badge Internship */}
            <div style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              backgroundColor: '#fff',
              border: '1px solid #d1d5db',
              borderRadius: '999px',
              padding: '3px 12px',
              fontSize: '11px',
              fontWeight: 600,
              color: '#374151',
            }}>
              {item.type}
            </div>
 
            {/* Logo */}
            <div style={{
              width: '72px',
              height: '72px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px',
              overflow: 'hidden',
            }}>
              <img
                src={item.logo}
                alt={item.company}
                style={{maxWidth:'100%', maxHeight:'100%', objectFit:'contain'}}
              />
            </div>
 
            {/* Company Name */}
            <h3 style={{fontSize:'20px', fontWeight:700, color:'#0f172a', lineHeight:1.3, margin:'0 0 16px 0'}}>
              {item.company}
            </h3>
 
            {/* Role */}
            <div style={{display:'flex', alignItems:'center', gap:'8px', marginBottom:'6px'}}>
              <BriefcaseIcon />
              <span style={{fontSize:'13px', color:'#6b7280', fontWeight:500}}>{item.role}</span>
            </div>
 
            {/* Division */}
            <div style={{display:'flex', alignItems:'center', gap:'8px', marginBottom:'16px'}}>
              <BriefcaseIcon />
              <span style={{fontSize:'13px', color:'#6b7280', fontWeight:500}}>{item.division}</span>
            </div>
 
            {/* Period */}
            <div style={{display:'flex', alignItems:'center', gap:'8px', marginBottom:'20px'}}>
              <CalendarIcon />
              <span style={{fontSize:'13px', color:'#6b7280', fontWeight:500}}>{item.period}</span>
            </div>
 
            {/* Divider */}
            <div style={{height:'1px', backgroundColor:'#f3f4f6', marginBottom:'16px'}} />
 
           
          </div>
        ))}
      </div>
    </section>
  );
}