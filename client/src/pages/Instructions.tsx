import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { ArrowLeft, Sparkles, Zap, Heart } from 'lucide-react';

/**
 * Página de instruções e dicas para o jogo
 */

export default function Instructions() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b border-pink-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation('/')}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-pink-600">Como Jogar</h1>
            <p className="text-sm text-purple-600">Guia completo do jogo</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Controles */}
          <Card className="p-6 border-pink-100">
            <h2 className="text-2xl font-bold text-pink-600 mb-4 flex items-center gap-2">
              <Zap className="w-6 h-6" />
              Controles
            </h2>
            <div className="space-y-3 text-gray-700">
              <div className="flex gap-4">
                <div className="flex-1">
                  <p className="font-semibold text-purple-600">Girar Câmera</p>
                  <p className="text-sm">Arraste o mouse para girar a vista ao redor do mundo</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <p className="font-semibold text-purple-600">Colocar Bloco</p>
                  <p className="text-sm">Clique no vazio para adicionar um novo bloco</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <p className="font-semibold text-purple-600">Remover Bloco</p>
                  <p className="text-sm">Clique em um bloco para removê-lo</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Tipos de Blocos */}
          <Card className="p-6 border-pink-100">
            <h2 className="text-2xl font-bold text-pink-600 mb-4 flex items-center gap-2">
              <Sparkles className="w-6 h-6" />
              Tipos de Blocos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-pink-300 rounded flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-800">Rosa</p>
                  <p className="text-sm text-gray-600">Cor principal do mundo mágico</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-purple-300 rounded flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-800">Lavanda</p>
                  <p className="text-sm text-gray-600">Tom suave e encantador</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-green-300 rounded flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-800">Menta</p>
                  <p className="text-sm text-gray-600">Fresco e revigorante</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-orange-200 rounded flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-800">Pêssego</p>
                  <p className="text-sm text-gray-600">Quente e aconchegante</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-blue-200 rounded flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-800">Azul Claro</p>
                  <p className="text-sm text-gray-600">Céu e água</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-yellow-100 rounded flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-800">Amarelo Pálido</p>
                  <p className="text-sm text-gray-600">Suave e luminoso</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Dicas */}
          <Card className="p-6 border-pink-100 bg-gradient-to-br from-pink-50 to-purple-50">
            <h2 className="text-2xl font-bold text-pink-600 mb-4 flex items-center gap-2">
              <Heart className="w-6 h-6" />
              Dicas e Truques
            </h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="text-pink-500 font-bold">✨</span>
                <span>Combina cores diferentes para criar estruturas mais interessantes</span>
              </li>
              <li className="flex gap-3">
                <span className="text-pink-500 font-bold">✨</span>
                <span>Tenta construir torres, casas ou formas abstratas</span>
              </li>
              <li className="flex gap-3">
                <span className="text-pink-500 font-bold">✨</span>
                <span>Usa o botão "Limpar Tudo" para começar um novo projeto</span>
              </li>
              <li className="flex gap-3">
                <span className="text-pink-500 font-bold">✨</span>
                <span>Experimenta diferentes ângulos de câmera para ver tua criação</span>
              </li>
              <li className="flex gap-3">
                <span className="text-pink-500 font-bold">✨</span>
                <span>Não há limite - cria o quanto quiseres!</span>
              </li>
            </ul>
          </Card>

          {/* Botões de Navegação */}
          <div className="flex justify-center gap-4 pt-4">
            <Button
              onClick={() => setLocation('/tutorial')}
              className="bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 text-white px-8"
            >
              Ver Tutorial Completo
            </Button>
            <Button
              onClick={() => setLocation('/')}
              className="bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 text-white px-8"
            >
              Voltar ao Jogo
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
