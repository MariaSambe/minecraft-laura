import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GameEngine, BLOCK_TYPES } from '@/components/GameEngine';
import { Inventory } from '@/components/Inventory';
import { GameStats } from '@/components/GameStats';
import { CreativeTools, type ToolType } from '@/components/CreativeTools';
import { Achievements, type Achievement } from '@/components/Achievements';
import { AchievementNotification } from '@/components/AchievementNotification';
import { SoundEffects } from '@/components/SoundEffects';
import { MagicParticles } from '@/components/MagicParticles';
import { useLocation } from 'wouter';
import { Trash2, RotateCcw, Sparkles, HelpCircle } from 'lucide-react';

/**
 * Página principal do jogo Minecraft - Laura's Pink World
 * Um jogo de construção com blocos coloridos em tema pastel
 * Desenvolvido com ❤️ para a Laura
 */

interface Block {
  x: number;
  y: number;
  z: number;
  type: keyof typeof BLOCK_TYPES;
}

export default function Home() {
  const [, setLocation] = useLocation();
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [selectedBlockType, setSelectedBlockType] = useState<keyof typeof BLOCK_TYPES>('PINK');
  const [selectedTool, setSelectedTool] = useState<ToolType>('place');
  const [brushSize, setBrushSize] = useState(1);
  const [showTutorial, setShowTutorial] = useState(true);
  const [lastAchievement, setLastAchievement] = useState<Achievement | null>(null);

  const blockCount = blocks.length;

  const handleAchievementUnlocked = (achievement: Achievement) => {
    setLastAchievement(achievement);
    // Tocar som de achievement
    (window as any).playClickSound?.();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-purple-50 relative">
      <SoundEffects />
      <MagicParticles />
      {/* Header */}
      <header className="border-b border-pink-100 bg-white/80 backdrop-blur-sm sticky top-0 z-20">
        <div className="container max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-300 to-purple-300 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-pink-600">Laura's Pink World</h1>
              <p className="text-sm text-purple-600">Jogo de Construção Mágico</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation('/instructions')}
              className="gap-2 text-purple-600 hover:text-purple-700"
            >
              <HelpCircle className="w-4 h-4" />
              Ajuda
            </Button>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-700">Blocos: {blockCount}</p>
              <p className="text-xs text-gray-500">Tipo: {BLOCK_TYPES[selectedBlockType].name}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-7xl mx-auto px-4 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Game Canvas */}
          <div className="lg:col-span-3">
            <Card className="overflow-hidden shadow-lg border-pink-100">
              <div className="bg-gradient-to-b from-pink-100 to-purple-100 h-[600px] rounded-lg overflow-hidden">
                <GameEngine selectedBlockType={selectedBlockType} onBlocksChange={setBlocks} />
              </div>
              <div className="bg-white p-4 border-t border-pink-100">
                <p className="text-sm text-gray-600">
                  💡 <strong>Como jogar:</strong> Arraste para girar a câmera. Clique em blocos para remover. Clique no vazio para adicionar.
                </p>
              </div>
            </Card>
          </div>

          {/* Sidebar Controls */}
          <aside className="lg:col-span-1 space-y-4">
            {/* Creative Tools */}
            <CreativeTools
              selectedTool={selectedTool}
              onSelectTool={setSelectedTool}
              brushSize={brushSize}
              onBrushSizeChange={setBrushSize}
            />

            {/* Block Selector */}
            <Inventory selectedBlockType={selectedBlockType} onSelectBlock={setSelectedBlockType} />

            {/* Actions */}
            <Card className="p-4 border-pink-100">
              <h2 className="text-lg font-semibold text-pink-600 mb-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full" />
                Ações
              </h2>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start gap-2 border-pink-200 hover:bg-pink-50"
                  onClick={() => setBlocks([])}
                >
                  <RotateCcw className="w-4 h-4" />
                  Limpar Tudo
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start gap-2 border-pink-200 hover:bg-pink-50"
                  onClick={() => setShowTutorial(!showTutorial)}
                >
                  <Sparkles className="w-4 h-4" />
                  Tutorial
                </Button>
              </div>
            </Card>

            {/* Stats */}
            <GameStats blocks={blocks} selectedBlockType={selectedBlockType} />

            {/* Achievements */}
            <Achievements blocks={blocks} onAchievementUnlocked={handleAchievementUnlocked} />
          </aside>
        </div>

        {/* Tutorial Modal */}
        {showTutorial && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="max-w-md border-pink-200 shadow-2xl">
              <div className="p-6">
                <h3 className="text-2xl font-bold text-pink-600 mb-4 flex items-center gap-2">
                  <Sparkles className="w-6 h-6" />
                  Bem-vinda, Laura!
                </h3>
                <div className="space-y-3 text-gray-700 mb-6">
                  <p>
                    <strong>🎮 Controles:</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Arraste o mouse para girar a câmera</li>
                    <li>Clique em um bloco para removê-lo</li>
                    <li>Clique no vazio para adicionar um novo bloco</li>
                    <li>Escolha cores diferentes no painel lateral</li>
                  </ul>
                  <p className="pt-2">
                    <strong>✨ Dica:</strong> Crie estruturas incríveis combinando cores pastel!
                  </p>
                </div>
                <Button
                  onClick={() => setShowTutorial(false)}
                  className="w-full bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 text-white"
                >
                  Começar a Jogar
                </Button>
              </div>
            </Card>
          </div>
        )}
      </main>

      {/* Achievement Notification */}
      <AchievementNotification achievement={lastAchievement} />

      {/* Footer */}
      <footer className="border-t border-pink-100 bg-white/50 backdrop-blur-sm mt-12 relative z-10">
        <div className="container max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-600">
          <p>Feito com ❤️ para Laura explorar sua criatividade</p>
        </div>
      </footer>
    </div>
  );
}
