import React, { useEffect, useState } from 'react';
import { Trophy, Star, Zap } from 'lucide-react';

/**
 * Notificação de Achievement Desbloqueado
 * Mostra uma animação quando um novo achievement é conquistado
 */

interface AchievementNotificationProps {
  achievement: {
    id: string;
    name: string;
    icon: 'trophy' | 'star' | 'zap';
  } | null;
}

export const AchievementNotification: React.FC<AchievementNotificationProps> = ({ achievement }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (achievement) {
      setIsVisible(true);
      const timer = setTimeout(() => setIsVisible(false), 3500);
      return () => clearTimeout(timer);
    }
  }, [achievement]);

  if (!achievement || !isVisible) return null;

  const getIcon = (iconType: string) => {
    switch (iconType) {
      case 'trophy':
        return <Trophy className="w-8 h-8 text-yellow-500" />;
      case 'star':
        return <Star className="w-8 h-8 text-pink-400" />;
      case 'zap':
        return <Zap className="w-8 h-8 text-purple-500" />;
      default:
        return <Trophy className="w-8 h-8" />;
    }
  };

  return (
    <div
      className="fixed top-8 right-8 z-50 animate-slide-up"
      style={{
        animation: 'slideUp 0.5s ease-out, fadeOut 0.5s ease-out 3s forwards',
      }}
    >
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeOut {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
          }
        }
      `}</style>
      <div className="bg-gradient-to-r from-yellow-100 to-pink-100 border-2 border-yellow-300 rounded-lg p-4 shadow-lg flex items-center gap-4">
        <div className="animate-bounce">{getIcon(achievement.icon)}</div>
        <div>
          <p className="text-sm font-bold text-gray-800">Achievement Desbloqueado!</p>
          <p className="text-sm text-gray-700">{achievement.name}</p>
        </div>
        <div className="text-2xl">🎉</div>
      </div>
    </div>
  );
};
