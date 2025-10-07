import { Github, Linkedin, ChevronDown, Code2, Sparkles } from 'lucide-react';

interface HeroProps {
  isDark: boolean;
}

export default function Hero({ isDark }: HeroProps) {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-violet-600 to-purple-700 animate-gradient"></div>

      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-96 h-96 bg-violet-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        <div className="absolute top-1/2 left-1/3 w-2 h-2 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-white rounded-full animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-white rounded-full animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <div className="animate-fade-in-up">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Code2 className="text-white animate-float" size={48} />
            <Sparkles className="text-yellow-300 animate-pulse" size={32} />
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Kartikeya Agnihotram
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl text-blue-100 font-semibold mb-6 leading-relaxed">
            Building intelligent, secure, and meaningful web experiences.
          </p>
          <p className="text-lg md:text-xl lg:text-2xl text-blue-50 mb-10 max-w-4xl mx-auto opacity-95 leading-relaxed">
            Aspiring software engineer specializing in modern web development, AI integration, Machine Learning and problem-solving through creative code.
          </p>

          <div className="flex flex-wrap gap-5 justify-center items-center">
            <button
              onClick={scrollToProjects}
              className="px-10 py-4 bg-white text-blue-600 rounded-full font-bold text-lg hover:bg-blue-50 transform hover:scale-110 transition-all duration-300 shadow-2xl hover:shadow-3xl animate-pulse-glow"
            >
              View Projects
            </button>
            <a
              href="https://github.com/0kartik"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 glass text-white rounded-full font-bold text-lg hover:bg-white/30 transform hover:scale-110 transition-all duration-300 flex items-center gap-3 shadow-xl hover:shadow-2xl"
            >
              <Github size={24} />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/kartikeya-agnihotram-135252291"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 glass text-white rounded-full font-bold text-lg hover:bg-white/30 transform hover:scale-110 transition-all duration-300 flex items-center gap-3 shadow-xl hover:shadow-2xl"
            >
              <Linkedin size={24} />
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer">
        <ChevronDown className="text-white opacity-80 hover:opacity-100 transition-opacity" size={40} />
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

        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out;
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
}
