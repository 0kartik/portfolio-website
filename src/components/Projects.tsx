import { ExternalLink, Github, Sparkles } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface ProjectsProps {
  isDark: boolean;
}

interface Project {
  title: string;
  date: string;
  description: string;
  tech: string[];
  highlights: string;
  demo?: string;
  github?: string;
}

export default function Projects({ isDark }: ProjectsProps) {
  const { ref, isVisible } = useScrollAnimation();
  const projects: Project[] = [
    {
      title: 'AI-Based News Credibility Checker',
      date: 'Jan–Jun 2025',
      description: 'Intelligent news verification system using machine learning',
      tech: ['Python', 'Flask', 'React', 'Machine Learning'],
      highlights: 'Built sentiment-based credibility detection using 3 ML models and live visual feedback.',
    },
    {
      title: 'StegX',
      date: 'Apr 2025',
      description: 'Full-stack steganography platform for secure data encryption',
      tech: ['Python', 'React', 'Node.js'],
      highlights: 'Developed a full-stack steganography platform enabling text, audio, and image encryption.',
      demo: 'https://steg-x-frontend.vercel.app',
    },
  ];

  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="projects" className={`py-24 px-6 ${isDark ? 'bg-gray-900' : 'bg-gray-50'} relative overflow-hidden`}>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-violet-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500 rounded-full filter blur-3xl"></div>
      </div>
      <div className={`max-w-6xl mx-auto section-rotate ${isVisible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="text-violet-600 animate-pulse" size={32} />
            <h2 className={`text-4xl md:text-6xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} tracking-tight`}>
              Featured Projects
            </h2>
            <Sparkles className="text-blue-600 animate-pulse" size={32} />
          </div>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-violet-600 mx-auto rounded-full animate-pulse-glow"></div>
          <p className={`mt-4 text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Innovative solutions powered by cutting-edge technology</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`${
                isDark ? 'bg-gray-800' : 'bg-white'
              } rounded-3xl p-10 shadow-2xl hover:shadow-3xl transform hover:-translate-y-3 hover:scale-105 transition-all duration-500 group border-2 ${isDark ? 'border-gray-700 hover:border-blue-500' : 'border-gray-200 hover:border-violet-400'} relative overflow-hidden`}
              style={{
                animation: `fade-in-up 0.6s ease-out ${index * 0.2}s both`,
              }}
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-500/10 to-violet-500/10 rounded-full filter blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
              <div className="mb-6 relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <h3 className={`text-2xl md:text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-violet-600 transition-all duration-300`}>
                    {project.title}
                  </h3>
                </div>
                <p className={`text-base font-semibold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                  {project.date}
                </p>
              </div>

              <p className={`text-lg md:text-xl mb-5 ${isDark ? 'text-gray-300' : 'text-gray-600'} leading-relaxed relative z-10`}>
                {project.description}
              </p>

              <div className={`p-5 rounded-2xl ${isDark ? 'bg-gray-900/50' : 'bg-blue-50'} mb-6 border ${isDark ? 'border-gray-700' : 'border-blue-100'} relative z-10`}>
                <p className={`text-base ${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                  {project.highlights}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 mb-8 relative z-10">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl text-sm font-semibold shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 cursor-pointer"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 relative z-10">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-blue-700 hover:to-violet-700 shadow-lg hover:shadow-xl hover:scale-105 duration-300"
                  >
                    <ExternalLink size={20} />
                    Live Demo
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl hover:scale-105 duration-300 ${
                      isDark
                        ? 'bg-gray-700 hover:bg-gray-600 text-white'
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                    }`}
                  >
                    <Github size={20} />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
