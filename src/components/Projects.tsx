import React from 'react';
import { Github, ExternalLink, Globe, Brain, Home, TrendingUp, Monitor, Smartphone } from 'lucide-react';

const projects = [
  {
    title: 'ChartTalks Social Media Platform',
    description:
      'A MERN-based social trading platform where traders share charts, setups, and market insights in real time.',
    image:
      '/charttalks.png',
    tags: ['MongoDB', 'AWS EC-2', 'Cloudflare r2', 'Express', 'Next.js', 'TypeScript','Redis', 'Socket.io', 'JWT', 'Tailwind CSS', 'React', 'Node.js', 'Docker', 'CI/CD', 'Nginx'],
    icon: TrendingUp,
    links: {
      github: 'https://www.charttalks.com',
      demo: 'https://www.charttalks.com'
    }
  },
  {
    title: 'Speech to Text (ASR) Transcription with Summary like Zoom',
    description: 'Real-time speech-to-text transcription with automated meeting summaries using AI and NLP.',
    image:
      '/ASR.png',
    tags: ['NLP', 'AI/ML','RNN', 'WebRTC', 'whisper', 'Next.js', 'TypeScript', 'TensorFlow.js', 'Web Speech API', 'OpenAI API', 'FastAPI', 'Docker'],
    icon: Monitor,
    links: {
      github: 'https://github.com',
      demo: 'https://demo.com'
    }
  },
  {
    title: 'Autonomous Boat with sonar and App based Navigation System',
    description: 'IoT-based autonomous boat with sonar navigation and mobile app control for obstacle detection and path planning.',
    image:
      'https://plus.unsplash.com/premium_photo-1734578982701-83b9f32e6bfc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YWklMjBib2F0JTIwYXV0b25vdW1zJTIwcm9ib3xlbnwwfHwwfHx8MA%3D%3D',
    tags: ['IoT', 'Raspberry Pi', 'Sonar', 'MongoDB', 'REST API', 'MQTT', 'Embedded C', 'Python', 'TensorFlow', 'OpenCV'],
    icon: Smartphone,
    links: {
      github: 'https://github.com',
      demo: 'https://demo.com'
    }
  },
  {
    title: 'Smart Home Automation',
    description: 'IoT-based home automation system with face recognition and voice control capabilities.',
    image:
      'https://plus.unsplash.com/premium_photo-1728776080545-0f160cfd35c9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c21hcnQlMjBob21lJTIwYXV0b21hdGlvbnxlbnwwfHwwfHx8MA%3D%3D',
    tags: ['IoT', 'Python', 'TensorFlow', 'OpenCV', 'Arduino', 'Arduino Studio'],
    icon: Home,
    links: {
      github: 'https://github.com',
      demo: 'https://demo.com'
    }
  },
  {
    title: 'HomeStayKashmir',
    description:
      'Modern booking platform for homestays in Kashmir with advanced filtering and search capabilities.',
    image:
      'https://images.unsplash.com/photo-1651147995753-e8d123f485a1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8a2FzaG1pciUyMGhvdXNlfGVufDB8fDB8fHww',
    tags: ['React', 'TypeScript', 'Tailwind', 'MongoDB', 'Node.js', 'Express', 'JWT', 'Razorpay', 'Cloudinary'],
    icon: Globe,
    links: {
      github: 'https://github.com',
      demo: 'https://demo.com'
    }
  },
  
  {
    title: 'Stock Market Predictor',
    description: 'Advanced LSTM-based prediction model for NIFTY 50 and BANKNIFTY using attention mechanism.',
    image:
      'https://images.unsplash.com/photo-1648098893250-1d03dce92467?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8c3RvY2slMjBtYXJrZXQlMjBwcmVkaWN0aW9ufGVufDB8fDB8fHww',
    tags: ['Python', 'LSTM', 'Attention Mechanism', 'Deep Learning', 'Time Series Analysis', 'Machine Learning', 'YFinance', 'TensorFlow', 'Pandas', 'NumPy'],
    icon: TrendingUp,
    links: {
      github: 'https://github.com',
      demo: 'https://demo.com'
    }
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-purple-900/20 via-black to-blue-900/20 animate-gradient-slow relative overflow-hidden">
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
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const isChartTalks = project.title === 'ChartTalks Social Media Platform';
            const isAutonomousBoat =
              project.title === 'Autonomous Boat with sonar and App based Navigation System';
            const isASR = 
              project.title === 'Speech to Text (ASR) Transcription with Summary like Zoom';
            return (
              <div
                key={index}
                className={`group relative transform transition-all duration-300 hover:-translate-y-2 ${
                  isChartTalks || isAutonomousBoat || isASR ? 'md:scale-[1.01]' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden rounded-xl bg-gradient-to-br from-purple-900/40 via-black/60 to-blue-900/40 p-[1px] transition-shadow duration-300 ${
                    isChartTalks || isAutonomousBoat || isASR
                      ? 'shadow-[0_0_28px_rgba(129,140,248,0.85)] group-hover:shadow-[0_0_55px_rgba(129,140,248,0.95)]'
                      : 'shadow-[0_0_0_rgba(129,140,248,0.6)] group-hover:shadow-[0_0_40px_rgba(129,140,248,0.55)]'
                  }`}
                >
                  <div className="relative overflow-hidden rounded-[0.7rem] bg-black/60">
                    {/* Project Image */}
                    <div className="relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
                    </div>

                    {/* Content below image */}
                    <div className="p-5 md:p-6 space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-[0_0_20px_rgba(129,140,248,0.7)] group-hover:scale-110 group-hover:-translate-y-0.5 transition-transform duration-300">
                            <Icon className="w-5 h-5" />
                          </div>
                          <h3 className="text-lg md:text-xl font-semibold text-white group-hover:text-purple-300 transition-colors duration-300">
                            {project.title}
                          </h3>
                        </div>
                        {isChartTalks && (
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-300 border border-purple-400/40">
                            Social Media For Traders
                          </span>
                        )}
                        {isAutonomousBoat && (
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-400/40">
                            IoT Autonomous Boat
                          </span>
                        )}
                        {isASR && (
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-300 border border-green-400/40">
                            Voice To Text Ai
                          </span>
                        )}
                      </div>

                      <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-3 py-1 text-xs md:text-sm rounded-full bg-white/5 text-purple-300 border border-purple-500/30 backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex gap-4 pt-1">
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm md:text-base text-gray-200 hover:text-purple-300 transition-colors"
                        >
                          <Github size={18} />
                          <span>Code</span>
                        </a>
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm md:text-base text-gray-200 hover:text-purple-300 transition-colors"
                        >
                          <ExternalLink size={18} />
                          {isChartTalks ? (
                            <>
                              <span>Visit</span>
                              <span className="text-xs text-purple-300/80">
                                www.charttalks.com
                              </span>
                            </>
                          ) : isASR ? (
                            <>
                              <span>Live Demo</span>
                              <span className="text-xs text-green-300/80">
                                AI Voice to Text Transcription & Summary Generator
                              </span>
                            </>
                          ) : (
                            <span>Demo</span>
                          )}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}