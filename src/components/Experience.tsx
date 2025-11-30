import React from 'react';
import { Calendar, Award, Briefcase, GraduationCap } from 'lucide-react';

const experiences = [
  {
    date: '2025 - Present',
    title: 'Ai ML Engineer',
    organization: 'Yono Entertainment pvt ltd.',
    description: 'Developed AI/ML solutions for entertainment platform optimization and user experience enhancement.',
    icon: Briefcase,
    color: 'from-cyan-400 to-blue-500'
  },
  {
    date: 'July 2023 - July 2025',
    title: 'MCA in Ai ML Specialization',
    organization: 'Lovely Professional University',
    description: 'Specialized in Ai & ML technologies with focus on neural networks and deep learning applications.',
    icon: GraduationCap,
    color: 'from-emerald-400 to-teal-400'
  },
  
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-gradient-to-b from-emerald-900/20 via-black to-purple-900/20 animate-gradient-slow relative overflow-hidden">
      <div className="stars-container">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 3}px`,
              height: `${Math.random() * 3}px`,
              '--duration': `${1 + Math.random() * 2}s`,
              '--delay': `${Math.random() * 2}s`
            } as React.CSSProperties}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-400 to-purple-400 mx-auto"></div>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-400/80 via-purple-400/60 to-blue-400/80 opacity-60"></div>

          {/* Experience items */}
          <div className="space-y-14 md:space-y-20">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              return (
                <div
                  key={index}
                  className={`relative flex items-start md:items-center ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline dot with pulse effect */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-2 md:-translate-x-3">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-emerald-400 to-purple-400 relative shadow-[0_0_25px_rgba(16,185,129,0.8)]">
                      <div className="absolute inset-0 w-6 h-6 rounded-full bg-gradient-to-r from-emerald-400 to-purple-400 animate-ping opacity-60"></div>
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`ml-12 md:ml-0 md:w-1/2 ${
                      index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'
                    }`}
                  >
                    <div className="relative p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-emerald-400/60 shadow-[0_0_0_rgba(16,185,129,0)] hover:shadow-[0_0_40px_rgba(16,185,129,0.45)] transform hover:-translate-y-1 transition-all duration-300 ease-out group overflow-hidden">
                      <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-emerald-400/80 via-purple-400/40 to-blue-400/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2 rounded-lg bg-gradient-to-r ${exp.color} group-hover:scale-110 group-hover:-translate-y-0.5 transition-transform duration-300`}
                          >
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <span className="text-sm text-emerald-400 flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {exp.date}
                          </span>
                        </div>
                        {exp.date.toLowerCase().includes('present') && (
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-400/40 shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                            Current
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-emerald-400 transition-colors duration-300">
                        {exp.title}
                      </h3>
                      <p className="text-purple-400 mb-2">{exp.organization}</p>
                      <p className="text-gray-300">{exp.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}