import { Code2, Sparkles, BookOpen, Briefcase } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface AboutProps {
  isDark: boolean;
}

export default function About({ isDark }: AboutProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="about" className={`py-24 px-6 ${isDark ? 'bg-gray-900' : 'bg-gray-50'} relative overflow-hidden`}>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-500 rounded-full filter blur-3xl"></div>
      </div>
      <div className={`max-w-4xl mx-auto section-slide-left ${isVisible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-6xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'} tracking-tight`}>
            About Me
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-violet-600 mx-auto rounded-full animate-pulse-glow"></div>
          <p className={`mt-4 text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Crafting digital experiences with passion and precision</p>
        </div>

        <div className={`${isDark ? 'glass-dark' : 'glass'} rounded-3xl p-8 md:p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-shrink-0">
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-600 via-violet-600 to-purple-600 flex items-center justify-center animate-gradient shadow-2xl animate-float">
                <Code2 size={72} className="text-white" />
              </div>
            </div>

            <div className={`flex-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
              <div className="flex items-start gap-3 mb-6">
                <Sparkles className="text-violet-500 mt-1 flex-shrink-0 animate-pulse" size={26} />
                <p className="text-lg md:text-xl leading-relaxed">
                  I'm a <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">B.Tech student</span> at Sreyas Institute of Engineering and Technology, passionate about crafting impactful digital experiences using modern web technologies and AI. I love bridging logic with creativity - from developing intelligent apps to designing sleek user interfaces.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className={`p-5 rounded-2xl ${isDark ? 'bg-gray-800/50' : 'bg-white/70'} hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                  <BookOpen className="text-blue-600 mb-2" size={28} />
                  <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">5th</p>
                  <p className="text-sm font-medium opacity-80">Hackathon Rank</p>
                </div>
                <div className={`p-5 rounded-2xl ${isDark ? 'bg-gray-800/50' : 'bg-white/70'} hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                  <Briefcase className="text-violet-600 mb-2" size={28} />
                  <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-600">5+</p>
                  <p className="text-sm font-medium opacity-80">Events Led</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
