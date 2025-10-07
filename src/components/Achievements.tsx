import { Trophy, Users, Award, Star } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface AchievementsProps {
  isDark: boolean;
}

interface Achievement {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export default function Achievements({ isDark }: AchievementsProps) {
  const { ref, isVisible } = useScrollAnimation();
  const achievements: Achievement[] = [
    {
      title: '5th Place Hackathon',
      description: '5th place among 130+ teams in a 24-hour hackathon',
      icon: <Trophy size={32} />,
      color: 'from-yellow-500 to-orange-500',
    },
    {
      title: 'Coding Club Coordinator',
      description: 'Led 5+ coding events & peer sessions',
      icon: <Users size={32} />,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Class Representative',
      description: 'Managed 70-student batch',
      icon: <Award size={32} />,
      color: 'from-violet-500 to-purple-600',
    },
  ];

  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="achievements" className={`py-24 px-6 ${isDark ? 'bg-gray-900' : 'bg-gray-50'} relative overflow-hidden`}>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-yellow-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500 rounded-full filter blur-3xl"></div>
      </div>
      <div className={`max-w-6xl mx-auto section-reveal ${isVisible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Star className="text-yellow-500 fill-yellow-500 animate-pulse" size={40} />
            <h2 className={`text-4xl md:text-6xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} tracking-tight`}>
              Achievements
            </h2>
            <Star className="text-yellow-500 fill-yellow-500 animate-pulse" size={40} />
          </div>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-violet-600 mx-auto rounded-full animate-pulse-glow"></div>
          <p className={`mt-4 text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Milestones and recognitions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.title}
              className={`${
                isDark ? 'bg-gray-800' : 'bg-white'
              } rounded-3xl p-10 shadow-2xl hover:shadow-3xl transform hover:-translate-y-4 hover:scale-105 transition-all duration-500 text-center group border-2 ${isDark ? 'border-gray-700 hover:border-blue-500' : 'border-gray-200 hover:border-violet-400'} relative overflow-hidden`}
              style={{
                animation: `fade-in-up 0.6s ease-out ${index * 0.15}s both`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-violet-500/5 group-hover:from-blue-500/10 group-hover:to-violet-500/10 transition-all duration-500"></div>

              <div className="relative z-10">
                <div className={`w-28 h-28 mx-auto mb-6 rounded-3xl bg-gradient-to-br ${achievement.color} flex items-center justify-center text-white shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 animate-float`}>
                  {achievement.icon}
                </div>

                <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'} group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-violet-600 transition-all duration-300`}>
                  {achievement.title}
                </h3>

                <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {achievement.description}
                </p>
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
