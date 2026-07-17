import React from 'react';
import { internshipsList } from '../data/portfolioData';

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.87-2.6-3.3-4.53-6.16-4.53z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

const ComputerLogo = () => (
  <svg viewBox="0 0 200 200" className="w-8 h-8">
    {/* Graduation Cap Diamond */}
    <polygon points="100,12 155,27 100,42 45,27" fill="black" />
    {/* Cap Band */}
    <path d="M72,35 Q100,45 128,35 L128,42 Q100,52 72,42 Z" fill="black" />
    {/* Cap Tassel */}
    <path d="M100,27 Q125,27 135,42 Q140,48 145,45" fill="none" stroke="black" strokeWidth="3" strokeLinecap="round" />
    <polygon points="145,45 152,55 140,52" fill="black" />

    {/* Head */}
    <circle cx="100" cy="62" r="16" fill="black" />

    {/* Blue Stylized Body / A-shape */}
    <path d="M45,65 C60,85 85,95 100,95 C115,95 140,85 155,65 C150,85 140,110 135,120 L155,185 C140,185 120,135 100,120 C80,135 60,185 45,185 L65,120 C60,110 50,85 45,65 Z" fill="#1c75bc" />

    {/* Swoosh Curve */}
    <path d="M25,130 Q100,110 175,125" fill="none" stroke="black" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

const getCompanyLogo = (key) => {
  if (key === 'google') return <GoogleLogo />;
  if (key === 'computer') return <ComputerLogo />;
  return null;
};

const InternshipCard = ({ intern, index }) => (
  <div 
    data-aos="fade-up"
    data-aos-delay={index * 150}
    className="bg-black/20 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:scale-[1.02] hover:bg-black/35 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500 flex flex-col justify-between"
  >
    <div>
      <div className="flex justify-between items-start mb-6">
        <span className="text-white/40 text-xs font-mono font-bold tracking-widest uppercase">
          {intern.duration}
        </span>
        <span className="bg-white/10 text-white text-[10px] font-black tracking-widest uppercase py-1 px-3 rounded-full border border-white/15">
          {intern.type || "Internship"}
        </span>
      </div>

      <div className="flex items-center gap-4 mb-6">
        {intern.logoKey && (
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center p-2 shrink-0 shadow-lg">
            {getCompanyLogo(intern.logoKey)}
          </div>
        )}
        <div>
          <h3 className="text-white text-2xl font-black mb-0.5 tracking-tight leading-tight">
            {intern.role}
          </h3>
          <p className="text-red-200 text-sm font-black tracking-wide uppercase">
            {intern.organization}
          </p>
        </div>
      </div>

      {/* Skills gained */}
      <div className="mb-6">
        <h4 className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2">Key Contributions:</h4>
        <ul className="text-white/90 text-sm font-medium space-y-1.5 pl-4 list-disc">
          {intern.skills.map((skill, i) => (
            <li key={i}>{skill}</li>
          ))}
        </ul>
      </div>
    </div>

    {/* Technologies used */}
    <div className="pt-4 border-t border-white/10">
      <h4 className="text-white/60 text-xs font-bold uppercase tracking-wider mb-3">Technologies:</h4>
      <div className="flex flex-wrap gap-2">
        {intern.tech.map((t) => (
          <span 
            key={t}
            className="px-3 py-1 text-xs font-mono font-bold text-white bg-white/10 rounded-full border border-white/10 hover:bg-white/20 transition-all"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const Internships = () => {
  return (
    <section className="bg-[#ff2a2a] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      
      {/* Torn paper divider at top */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0a0a0a]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-20">
        
        {/* Header */}
        <div data-aos="fade-up" className="mb-16 md:mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4 tracking-tight uppercase">
            Work Experience
          </h2>
          <p className="text-red-100 text-base md:text-lg font-semibold max-w-lg mx-auto">
            Practical experience where I applied software engineering principles and built real-world solutions.
          </p>
        </div>

        {/* Internship Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
          {internshipsList.map((intern, index) => (
            <SkillCardWrapper key={intern.organization} intern={intern} index={index} />
          ))}
        </div>

      </div>

      {/* Decorative stars */}
      <div className="absolute bottom-10 left-10 text-black opacity-20 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

// Simple wrapper wrapper to map correctly
const SkillCardWrapper = ({ intern, index }) => (
  <InternshipCard intern={intern} index={index} />
);

export default Internships;
