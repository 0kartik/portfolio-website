import { Heart } from 'lucide-react';

interface FooterProps {
  isDark: boolean;
}

export default function Footer({ isDark }: FooterProps) {
  return (
    <footer className={`py-8 px-6 ${isDark ? 'bg-gray-900 border-t border-gray-800' : 'bg-gray-50 border-t border-gray-200'}`}>
      <div className="max-w-6xl mx-auto text-center">
        <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} flex items-center justify-center gap-2`}>
          <span>2025 Kartikeya Agnihotram</span>
          <span className="text-red-500">
            <Heart size={16} fill="currentColor" />
          </span>
        </p>
      </div>
    </footer>
  );
}
