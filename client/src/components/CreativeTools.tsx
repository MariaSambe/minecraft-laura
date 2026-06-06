import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Paintbrush, Eraser } from 'lucide-react';

/**
 * Componente de Ferramentas Criativas
 * Permite usar pincel para pintar múltiplos blocos e borracha para limpar áreas
 */

export type ToolType = 'place' | 'remove' | 'brush' | 'eraser';

interface CreativeToolsProps {
  selectedTool: ToolType;
  onSelectTool: (tool: ToolType) => void;
  brushSize: number;
  onBrushSizeChange: (size: number) => void;
}

export const CreativeTools: React.FC<CreativeToolsProps> = ({
  selectedTool,
  onSelectTool,
  brushSize,
  onBrushSizeChange,
}) => {
  return (
    <Card className="p-4 border-pink-100">
      <h2 className="text-lg font-semibold text-pink-600 mb-4 flex items-center gap-2">
        <div className="w-2 h-2 bg-pink-400 rounded-full" />
        Ferramentas Criativas
      </h2>

      <div className="space-y-3">
        {/* Modo Colocar */}
        <button
          onClick={() => onSelectTool('place')}
          className={`w-full p-3 rounded-lg text-left transition-all duration-200 flex items-center gap-2 ${
            selectedTool === 'place'
              ? 'ring-2 ring-pink-400 bg-pink-50 font-semibold'
              : 'hover:bg-pink-50'
          }`}
        >
          <div className="w-5 h-5 bg-pink-300 rounded" />
          <span className="text-sm">Colocar Bloco</span>
        </button>

        {/* Modo Remover */}
        <button
          onClick={() => onSelectTool('remove')}
          className={`w-full p-3 rounded-lg text-left transition-all duration-200 flex items-center gap-2 ${
            selectedTool === 'remove'
              ? 'ring-2 ring-pink-400 bg-pink-50 font-semibold'
              : 'hover:bg-pink-50'
          }`}
        >
          <div className="w-5 h-5 bg-gray-300 rounded opacity-50" />
          <span className="text-sm">Remover Bloco</span>
        </button>

        {/* Pincel */}
        <button
          onClick={() => onSelectTool('brush')}
          className={`w-full p-3 rounded-lg text-left transition-all duration-200 flex items-center gap-2 ${
            selectedTool === 'brush'
              ? 'ring-2 ring-pink-400 bg-pink-50 font-semibold'
              : 'hover:bg-pink-50'
          }`}
        >
          <Paintbrush className="w-5 h-5 text-purple-500" />
          <span className="text-sm">Pincel</span>
        </button>

        {/* Borracha */}
        <button
          onClick={() => onSelectTool('eraser')}
          className={`w-full p-3 rounded-lg text-left transition-all duration-200 flex items-center gap-2 ${
            selectedTool === 'eraser'
              ? 'ring-2 ring-pink-400 bg-pink-50 font-semibold'
              : 'hover:bg-pink-50'
          }`}
        >
          <Eraser className="w-5 h-5 text-red-400" />
          <span className="text-sm">Borracha</span>
        </button>
      </div>

      {/* Tamanho do Pincel/Borracha */}
      {(selectedTool === 'brush' || selectedTool === 'eraser') && (
        <div className="mt-4 pt-4 border-t border-pink-200">
          <label className="text-sm font-semibold text-gray-700 block mb-2">
            Tamanho: {brushSize}x{brushSize}
          </label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((size) => (
              <button
                key={size}
                onClick={() => onBrushSizeChange(size)}
                className={`flex-1 py-2 rounded text-xs font-semibold transition-all ${
                  brushSize === size
                    ? 'bg-pink-400 text-white ring-2 ring-pink-300'
                    : 'bg-pink-100 text-pink-700 hover:bg-pink-200'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Dica */}
      <div className="mt-4 p-3 bg-purple-50 rounded-lg border border-purple-200">
        <p className="text-xs text-purple-700">
          💡 <strong>Dica:</strong> Use o pincel para pintar múltiplos blocos rapidamente, ou a borracha para limpar áreas grandes!
        </p>
      </div>
    </Card>
  );
};
