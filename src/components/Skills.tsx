import { Code, Layers, Library, Wrench } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface SkillsProps {
  isDark: boolean;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  color: string;
}

export default function Skills({ isDark }: SkillsProps) {
  const { ref, isVisible } = useScrollAnimation();
  const skillCategories: SkillCategory[] = [
    {
      title: 'Languages',
      icon: <Code size={32} />,
      skills: ['Java', 'Python', 'C/C++', 'SQL', 'HTML', 'CSS', 'R'],
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Frameworks',
      icon: <Layers size={32} />,
      skills: ['React', 'Node.js', 'Flask', 'FastAPI'],
      color: 'from-violet-500 to-violet-600',
    },
    {
      title: 'Libraries',
      icon: <Library size={32} />,
      skills: ['pandas', 'NumPy', 'Matplotlib', 'seaborn'],
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Tools',
      icon: <Wrench size={32} />,
      skills: ['Git', 'VS Code', 'PyCharm', 'IntelliJ', 'Eclipse'],
      color: 'from-indigo-500 to-indigo-600',
    },
  ];

  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="skills" className={`py-24 px-6 ${isDark ? 'bg-gray-800' : 'bg-white'} relative overflow-hidden`}>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500 rounded-full filter blur-3xl"></div>
      </div>
      <div className={`max-w-6xl mx-auto section-scale ${isVisible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-6xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'} tracking-tight`}>
            Skills & Technologies
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-violet-600 mx-auto rounded-full animate-pulse-glow"></div>
          <p className={`mt-4 text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Technical expertise across the full development stack</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className={`${isDark ? 'bg-gray-900/50' : 'bg-gray-50'} rounded-3xl p-8 shadow-xl hover:shadow-2xl transform hover:-translate-y-3 hover:scale-105 transition-all duration-500 border ${isDark ? 'border-gray-700' : 'border-gray-200'} group cursor-pointer`}
              style={{
                animation: `fade-in-up 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center text-white mb-6 shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                {category.icon}
              </div>

              <h3 className={`text-2xl font-bold mb-5 ${isDark ? 'text-white' : 'text-gray-900'} group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-violet-600 transition-all duration-300`}>
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold ${
                      isDark
                        ? 'bg-gray-800 text-gray-200 hover:bg-gray-700'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    } shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 cursor-pointer`}
                  >
                    {skill}
                  </span>
                ))}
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
