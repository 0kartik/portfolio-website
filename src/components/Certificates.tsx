import { Award, BadgeCheck } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface CertificatesProps {
  isDark: boolean;
}

interface Certificate {
  title: string;
  issuer: string;
  icon: string;
  link?: string;
}

export default function Certificates({ isDark }: CertificatesProps) {
  const { ref, isVisible } = useScrollAnimation();
  const certificates: Certificate[] = [
    {
      title: 'Intro to Machine Learning',
      issuer: 'Kaggle',
      icon: 'K',
    },
    {
      title: 'SQL Basics',
      issuer: 'HackerRank',
      icon: 'H',
    },
    {
      title: 'Blockchain Club Credential',
      issuer: 'Algorand',
      icon: 'A',
    },
  ];

  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="certificates" className={`py-24 px-6 ${isDark ? 'bg-gray-800' : 'bg-white'} relative overflow-hidden`}>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-violet-500 rounded-full filter blur-3xl"></div>
      </div>
      <div className={`max-w-6xl mx-auto section-slide-right ${isVisible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BadgeCheck className="text-blue-600" size={40} />
            <h2 className={`text-4xl md:text-6xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} tracking-tight`}>
              Certificates
            </h2>
          </div>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-violet-600 mx-auto rounded-full animate-pulse-glow"></div>
          <p className={`mt-4 text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Professional certifications and credentials</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <div
              key={cert.title}
              className={`${
                isDark ? 'bg-gray-900/50' : 'bg-gray-50'
              } rounded-3xl p-8 shadow-xl hover:shadow-2xl transform hover:-translate-y-3 hover:scale-105 transition-all duration-500 group cursor-pointer border-2 ${isDark ? 'border-gray-700 hover:border-violet-500' : 'border-gray-200 hover:border-blue-400'} relative overflow-hidden`}
              style={{
                animation: `fade-in-up 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-violet-500/10 rounded-full filter blur-2xl group-hover:scale-150 transition-transform duration-700"></div>

              <div className="flex flex-col items-center text-center relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 via-violet-600 to-purple-600 flex items-center justify-center text-white font-bold text-3xl flex-shrink-0 shadow-2xl mb-5 group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 animate-gradient">
                  {cert.icon}
                </div>

                <div className="flex-1 mb-4">
                  <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'} group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-violet-600 transition-all duration-300`}>
                    {cert.title}
                  </h3>
                  <p className={`text-base font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {cert.issuer}
                  </p>
                </div>

                <Award className={`${isDark ? 'text-blue-400' : 'text-blue-600'} group-hover:scale-125 transition-transform duration-300`} size={28} />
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
