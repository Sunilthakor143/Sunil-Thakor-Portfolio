import React from 'react';
import stackImage from '../assets/about/Hero.png';
import { aboutContent } from '../data/portfolioData';

// Tech stack SVG icons rendered inline for crisp rendering
const JavaIcon = () => (
  <svg className="w-10 h-10 md:w-12 md:h-12" viewBox="0 0 32 32" fill="none">
    <path d="M10 26C16.6274 26 22 25.1046 22 24C22 22.8954 16.6274 22 10 22C3.37258 22 0 22.8954 0 24C0 25.1046 3.37258 26 10 26Z" fill="#E76F51"/>
    <path d="M25.6 15C25.6 19.5 22 20.8 17.6 20.8C13.2 20.8 4 19.5 4 15V8H25.6V15Z" fill="#F4A261"/>
    <path d="M25.6 8H29C30.7 8 32 9.3 32 11C32 12.7 30.7 14 29 14H25.6V8ZM27.6 10V12H29C29.6 12 30 11.6 30 11C30 10.4 29.6 10 29 10H27.6Z" fill="#F4A261"/>
    <path d="M12.6 1C12.6 1 14.6 3.5 12.6 5.5C10.6 7.5 13.6 9 13.6 9" stroke="#E76F51" strokeWidth="2" strokeLinecap="round"/>
    <path d="M17.6 2.5C17.6 2.5 19.1 4.5 17.6 6C16.1 7.5 18.6 9 18.6 9" stroke="#E76F51" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const SpringBootIcon = () => (
  <svg className="w-10 h-10 md:w-12 md:h-12" viewBox="0 0 32 32" fill="none">
    <path d="M16 2C8.268 2 2 8.268 2 16C2 23.732 8.268 30 16 30C23.732 30 30 23.732 30 16C30 8.268 23.732 2 16 2ZM19.67 22.82C18.6 23.36 17.34 23.64 16 23.64C11.78 23.64 8.36 20.22 8.36 16C8.36 11.78 11.78 8.36 16 8.36C17.34 8.36 18.6 8.64 19.67 9.18L16.73 14.28C16.5 14.1 16.26 14 16 14C14.9 14 14 14.9 14 16C14 17.1 14.9 18 16 18C16.26 18 16.5 17.9 16.73 17.72L19.67 22.82ZM23.64 16C23.64 17.34 23.36 18.6 22.82 19.67L17.72 16.73C17.9 16.5 18 16.26 18 16C18 14.9 17.1 14 16 14L16 8.36C20.22 8.36 23.64 11.78 23.64 16Z" fill="#6DB33F"/>
  </svg>
);

const ReactIcon = () => (
  <svg className="w-10 h-10 md:w-12 md:h-12" viewBox="0 0 32 32" fill="none">
    <ellipse cx="16" cy="16" rx="4.5" ry="13" transform="rotate(30 16 16)" stroke="#61DAFB" strokeWidth="1.5" />
    <ellipse cx="16" cy="16" rx="4.5" ry="13" transform="rotate(90 16 16)" stroke="#61DAFB" strokeWidth="1.5" />
    <ellipse cx="16" cy="16" rx="4.5" ry="13" transform="rotate(150 16 16)" stroke="#61DAFB" strokeWidth="1.5" />
    <circle cx="16" cy="16" r="2.5" fill="#61DAFB" />
  </svg>
);

const SqlIcon = () => (
  <svg className="w-10 h-10 md:w-12 md:h-12" viewBox="0 0 32 32" fill="none">
    <path d="M16 6C22.6274 6 28 4.65685 28 3C28 1.34315 22.6274 0 16 0C9.37258 0 4 1.34315 4 3C4 4.65685 9.37258 6 16 6Z" fill="#00758F"/>
    <path d="M28 8C28 9.65685 22.6274 11 16 11C9.37258 11 4 9.65685 4 8V4.5C6.5 6 11 7 16 7C21 7 25.5 6 28 4.5V8Z" fill="#00758F"/>
    <path d="M28 15C28 16.6569 22.6274 18 16 18C9.37258 18 4 16.6569 4 15V11.5C6.5 13 11 14 16 14C21 14 25.5 13 28 11.5V15Z" fill="#00758F"/>
    <path d="M28 22C28 23.6569 22.6274 25 16 25C9.37258 25 4 23.6569 4 22V18.5C6.5 20 11 21 16 21C21 21 25.5 20 28 18.5V22Z" fill="#00758F"/>
  </svg>
);

const MongodbIcon = () => (
  <svg className="w-10 h-10 md:w-12 md:h-12" viewBox="0 0 32 32" fill="none">
    <path d="M16 2C15 6 10 13.5 10 18.5C10 23.5 13 26.5 16 30C19 26.5 22 23.5 22 18.5C22 13.5 17 6 16 2Z" fill="#439934"/>
    <path d="M16 2C15.5 6 13 13.5 13 18.5C13 22.5 14.5 25 16 27.5V2Z" fill="#589636"/>
  </svg>
);

const MicroservicesIcon = () => (
  <svg className="w-10 h-10 md:w-12 md:h-12" viewBox="0 0 32 32" fill="none" stroke="#E0A96D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="16,3 27,9 27,21 16,27 5,21 5,9" />
    <line x1="16" y1="3" x2="16" y2="15" />
    <line x1="16" y1="15" x2="27" y2="21" />
    <line x1="16" y1="15" x2="5" y2="21" />
    <circle cx="16" cy="15" r="3" fill="#E0A96D" />
  </svg>
);

const AwsIcon = () => (
  <svg className="w-10 h-10 md:w-12 md:h-12" viewBox="0 0 32 32" fill="none">
    <path d="M16 4C9 4 4.5 8.5 4.5 14C4.5 18 7.5 20.5 10.5 20.5C11.5 20.5 12 20 12 19.2C12 18.5 11 17 9.5 16C8 15 7.5 13.5 7.5 12.5C7.5 9 11 6.5 16 6.5C21 6.5 24 9 24 12.5C24 14.5 22.5 16.5 19.5 17.5C16.5 18.5 14.5 19 13.5 20C12.5 21 12 22 12 23C12 24.5 13.5 26 16 26C21 26 27.5 20.5 27.5 14C27.5 8.5 23 4 16 4Z" fill="#FF9900"/>
    <path d="M6 23C11 26.5 18 27.5 24.5 25" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M22 23L25 25L23.5 22" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

const About = () => {
  return (
    <section id="about" className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        
        {/* Left Side: ID Badge and Skills */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img 
                  src={stackImage} 
                  alt="Sunil Thakor — Java Full Stack Developer" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20 w-full">
          
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">{aboutContent.heading}</h2>
          <p 
            className="text-lg font-bold mb-12 leading-relaxed max-w-3xl text-red-50"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />

          {/* Premium Glassmorphic Tech Stack Container */}
          <div className="mt-8 bg-black/30 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/10 w-full max-w-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <h3 className="text-white text-xs font-mono font-bold tracking-widest uppercase mb-6 opacity-75">
              Core Technologies
            </h3>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-4 md:gap-6 justify-items-center">
              
              {/* Java */}
              <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white/5 rounded-2xl flex items-center justify-center p-1.5 border border-white/5 shadow-inner">
                  <JavaIcon />
                </div>
                <span className="text-[9px] font-bold text-white/70 uppercase tracking-wider font-mono">Java</span>
              </div>

              {/* Spring Boot */}
              <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white/5 rounded-2xl flex items-center justify-center p-1.5 border border-white/5 shadow-inner">
                  <SpringBootIcon />
                </div>
                <span className="text-[9px] font-bold text-white/70 uppercase tracking-wider font-mono">Spring</span>
              </div>

              {/* React.js */}
              <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white/5 rounded-2xl flex items-center justify-center p-1.5 border border-white/5 shadow-inner">
                  <ReactIcon />
                </div>
                <span className="text-[9px] font-bold text-white/70 uppercase tracking-wider font-mono">React</span>
              </div>

              {/* SQL */}
              <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white/5 rounded-2xl flex items-center justify-center p-1.5 border border-white/5 shadow-inner">
                  <SqlIcon />
                </div>
                <span className="text-[9px] font-bold text-white/70 uppercase tracking-wider font-mono">SQL</span>
              </div>

              {/* MongoDB */}
              <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white/5 rounded-2xl flex items-center justify-center p-1.5 border border-white/5 shadow-inner">
                  <MongodbIcon />
                </div>
                <span className="text-[9px] font-bold text-white/70 uppercase tracking-wider font-mono">Mongo</span>
              </div>

              {/* Microservices */}
              <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white/5 rounded-2xl flex items-center justify-center p-1.5 border border-white/5 shadow-inner">
                  <MicroservicesIcon />
                </div>
                <span className="text-[9px] font-bold text-white/70 uppercase tracking-wider font-mono">Micro</span>
              </div>

              {/* AWS */}
              <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white/5 rounded-2xl flex items-center justify-center p-1.5 border border-white/5 shadow-inner">
                  <AwsIcon />
                </div>
                <span className="text-[9px] font-bold text-white/70 uppercase tracking-wider font-mono">AWS</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-black opacity-30 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-black opacity-30 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;
