import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { BLOCK_TYPES } from './GameEngine';

/**
 * Componente de Estatísticas do Jogo
 * Mostra informações sobre os blocos colocados
 */

interface Block {
  x: number;
  y: number;
  z: number;
  type: keyof typeof BLOCK_TYPES;
}

interface GameStatsProps {
  blocks: Block[];
  selectedBlockType: keyof typeof BLOCK_TYPES;
}

export const GameStats: React.FC<GameStatsProps> = ({ blocks, selectedBlockType }) => {
  const [stats, setStats] = useState({
    total: 0,
    byType: {} as Record<keyof typeof BLOCK_TYPES, number>,
    highestPoint: 0,
  });

  useEffect(() => {
    const byType = Object.keys(BLOCK_TYPES).reduce((acc, key) => {
      acc[key as keyof typeof BLOCK_TYPES] = blocks.filter(b => b.type === key).length;
      return acc;
    }, {} as Record<keyof typeof BLOCK_TYPES, number>);

    const highestPoint = blocks.length > 0 ? Math.max(...blocks.map(b => b.y)) : 0;

    setStats({
      total: blocks.length,
      byType,
      highestPoint,
    });
  }, [blocks]);

  const topBlockTypes = Object.entries(stats.byType)
    .filter(([_, count]) => count > 0)
    .sort(([_, a], [__, b]) => b - a)
    .slice(0, 3);

  return (
    <Card className="p-4 border-pink-100 bg-gradient-to-br from-pink-50 to-purple-50">
      <h2 className="text-lg font-semibold text-pink-600 mb-4">Estatísticas</h2>
      <div className="space-y-3 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Total de Blocos:</span>
          <span className="font-bold text-pink-600 text-lg">{stats.total}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-600">Bloco Selecionado:</span>
          <span className="font-semibold text-purple-600">{BLOCK_TYPES[selectedBlockType].name}</span>
        </div>

        {stats.total > 0 && (
          <>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Ponto Mais Alto:</span>
              <span className="font-semibold text-purple-600">{stats.highestPoint}</span>
            </div>

            {topBlockTypes.length > 0 && (
              <div className="pt-2 border-t border-pink-200">
                <p className="text-gray-600 mb-2 font-semibold">Blocos Mais Usados:</p>
                <div className="space-y-1">
                  {topBlockTypes.map(([type, count]) => (
                    <div key={type} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded"
                          style={{
                            backgroundColor: `#${BLOCK_TYPES[type as keyof typeof BLOCK_TYPES].color
                              .toString(16)
                              .padStart(6, '0')}`,
                          }}
                        />
                        <span>{BLOCK_TYPES[type as keyof typeof BLOCK_TYPES].name}</span>
                      </div>
                      <span className="font-semibold text-gray-700">{count}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </Card>
  );
};
