import React from 'react';
import { Card } from '@/components/ui/card';
import { BLOCK_TYPES } from './GameEngine';

/**
 * Componente de Inventário
 * Mostra os blocos disponíveis e permite seleção
 */

interface InventoryProps {
  selectedBlockType: keyof typeof BLOCK_TYPES;
  onSelectBlock: (blockType: keyof typeof BLOCK_TYPES) => void;
}

export const Inventory: React.FC<InventoryProps> = ({ 
  selectedBlockType, 
  onSelectBlock 
}) => {
  return (
    <Card className="p-4 border-pink-100">
      <h2 className="text-lg font-semibold text-pink-600 mb-4 flex items-center gap-2">
        <div className="w-2 h-2 bg-pink-400 rounded-full" />
        Blocos Disponíveis
      </h2>
      <div className="space-y-2">
        {Object.entries(BLOCK_TYPES).map(([key, block]) => (
          <button
            key={key}
            onClick={() => onSelectBlock(key as keyof typeof BLOCK_TYPES)}
            className={`w-full p-3 rounded-lg text-left transition-all duration-200 transform hover:scale-105 block-selector ${
              selectedBlockType === key
                ? 'ring-2 ring-pink-400 bg-pink-50 font-semibold shadow-md selected'
                : 'hover:bg-pink-50 hover:shadow-sm'
            }`}
            style={{
              backgroundColor: selectedBlockType === key ? `${block.color}20` : 'transparent',
              borderLeft: `4px solid #${block.color.toString(16).padStart(6, '0')}`,
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-5 h-5 rounded shadow-sm"
                style={{ backgroundColor: `#${block.color.toString(16).padStart(6, '0')}` }}
              />
              <span className="text-sm font-medium">{block.name}</span>
              {selectedBlockType === key && (
                <span className="ml-auto text-xs bg-pink-200 text-pink-700 px-2 py-1 rounded-full">
                  Selecionado
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
};
