import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Trophy, Star, Zap } from 'lucide-react';

/**
 * Sistema de Achievements e Desafios
 * Motiva a jogadora com desafios progressivos
 */

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: 'trophy' | 'star' | 'zap';
  condition: (blocks: any[]) => boolean;
  unlocked: boolean;
  unlockedAt?: number;
}

interface Block {
  x: number;
  y: number;
  z: number;
  type: string;
}

interface AchievementsProps {
  blocks: Block[];
  onAchievementUnlocked?: (achievement: Achievement) => void;
}

export const Achievements: React.FC<AchievementsProps> = ({ blocks, onAchievementUnlocked }) => {
  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: 'first_block',
      name: 'Primeiro Passo',
      description: 'Coloca o teu primeiro bloco',
      icon: 'star',
      condition: (blocks) => blocks.length >= 1,
      unlocked: false,
    },
    {
      id: 'builder',
      name: 'Construtora',
      description: 'Coloca 10 blocos',
      icon: 'trophy',
      condition: (blocks) => blocks.length >= 10,
      unlocked: false,
    },
    {
      id: 'architect',
      name: 'Arquiteta',
      description: 'Coloca 25 blocos',
      icon: 'trophy',
      condition: (blocks) => blocks.length >= 25,
      unlocked: false,
    },
    {
      id: 'master_builder',
      name: 'Mestra Construtora',
      description: 'Coloca 50 blocos',
      icon: 'trophy',
      condition: (blocks) => blocks.length >= 50,
      unlocked: false,
    },
    {
      id: 'sky_high',
      name: 'Toca o Céu',
      description: 'Constrói uma torre com altura 10',
      icon: 'zap',
      condition: (blocks) => {
        if (blocks.length === 0) return false;
        const maxHeight = Math.max(...blocks.map((b) => b.y));
        return maxHeight >= 10;
      },
      unlocked: false,
    },
    {
      id: 'rainbow',
      name: 'Arco-Íris',
      description: 'Usa 5 cores diferentes',
      icon: 'star',
      condition: (blocks) => {
        const uniqueColors = new Set(blocks.map((b) => b.type)).size;
        return uniqueColors >= 5;
      },
      unlocked: false,
    },
    {
      id: 'artist',
      name: 'Artista',
      description: 'Usa todas as 8 cores',
      icon: 'trophy',
      condition: (blocks) => {
        const uniqueColors = new Set(blocks.map((b) => b.type)).size;
        return uniqueColors >= 8;
      },
      unlocked: false,
    },
    {
      id: 'explorer',
      name: 'Exploradora',
      description: 'Coloca blocos em 3 alturas diferentes',
      icon: 'zap',
      condition: (blocks) => {
        if (blocks.length === 0) return false;
        const uniqueHeights = new Set(blocks.map((b) => b.y)).size;
        return uniqueHeights >= 3;
      },
      unlocked: false,
    },
  ]);

  useEffect(() => {
    setAchievements((prevAchievements) =>
      prevAchievements.map((achievement) => {
        const isNowUnlocked = achievement.condition(blocks);
        const wasUnlocked = achievement.unlocked;

        if (isNowUnlocked && !wasUnlocked) {
          // Novo achievement desbloqueado!
          onAchievementUnlocked?.({
            ...achievement,
            unlocked: true,
            unlockedAt: Date.now(),
          });
        }

        return {
          ...achievement,
          unlocked: isNowUnlocked,
        };
      })
    );
  }, [blocks, onAchievementUnlocked]);

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalCount = achievements.length;

  const getIcon = (iconType: string) => {
    switch (iconType) {
      case 'trophy':
        return <Trophy className="w-5 h-5 text-yellow-500" />;
      case 'star':
        return <Star className="w-5 h-5 text-pink-400" />;
      case 'zap':
        return <Zap className="w-5 h-5 text-purple-500" />;
      default:
        return <Trophy className="w-5 h-5" />;
    }
  };

  return (
    <Card className="p-4 border-pink-100">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-pink-600 flex items-center gap-2">
          <Trophy className="w-5 h-5" />
          Achievements
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          {unlockedCount} de {totalCount} desbloqueados
        </p>
      </div>

      {/* Barra de Progresso */}
      <div className="mb-4 h-2 bg-pink-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-pink-400 to-purple-400 transition-all duration-300"
          style={{ width: `${(unlockedCount / totalCount) * 100}%` }}
        />
      </div>

      {/* Lista de Achievements */}
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`p-3 rounded-lg transition-all ${
              achievement.unlocked
                ? 'bg-gradient-to-r from-yellow-50 to-pink-50 border border-yellow-200'
                : 'bg-gray-50 border border-gray-200 opacity-60'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-1">{getIcon(achievement.icon)}</div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold ${achievement.unlocked ? 'text-gray-800' : 'text-gray-600'}`}>
                  {achievement.name}
                </p>
                <p className="text-xs text-gray-600">{achievement.description}</p>
              </div>
              {achievement.unlocked && <div className="text-lg">✨</div>}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
