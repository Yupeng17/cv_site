'use client';

import { personalInfo } from '@/data/portfolio';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-32 pb-20 relative overflow-visible">
      {/* Animated background gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary opacity-20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary opacity-20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent opacity-10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

      {/* Gradient fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-background pointer-events-none"></div>

      {/* Particle effects */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `particle-float ${5 + Math.random() * 5}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10 py-8">
        <div className="mb-12">
          <h1 className="text-6xl md:text-8xl font-bold mb-16 gradient-text text-glow animate-scale-in leading-normal py-4">
            {personalInfo.name}
          </h1>
          <p className="text-2xl md:text-3xl text-gray-200 mb-4 animate-slide-down" style={{ animationDelay: '0.2s' }}>
            {personalInfo.title}
          </p>
          <p className="text-xl text-gray-300 italic animate-fade-in" style={{ animationDelay: '0.4s' }}>
            {personalInfo.tagline}
          </p>
        </div>

        <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto animate-slide-up">
          {personalInfo.description}
        </p>

        <div className="flex flex-wrap gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-primary text-white px-8 py-4 rounded-full hover:bg-secondary transition-all duration-300 hover:scale-110 hover:shadow-xl font-semibold group"
          >
            <span className="flex items-center gap-2">
              Get In Touch
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="px-8 py-4 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-xl font-semibold"
          >
            Learn More
          </button>
        </div>

      </div>
    </section>
  );
}
