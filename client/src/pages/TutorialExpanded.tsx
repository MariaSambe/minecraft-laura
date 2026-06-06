import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { ArrowLeft, Sparkles, Zap, Heart, Paintbrush, Eraser, Trophy } from 'lucide-react';

/**
 * Página de Tutorial Expandido
 * Inclui informações sobre ferramentas criativas e achievements
 */

export default function TutorialExpanded() {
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
            <h1 className="text-2xl font-bold text-pink-600">Tutorial Completo</h1>
            <p className="text-sm text-purple-600">Aprende tudo sobre o jogo</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Ferramentas Criativas */}
          <Card className="p-6 border-pink-100">
            <h2 className="text-2xl font-bold text-pink-600 mb-4 flex items-center gap-2">
              <Paintbrush className="w-6 h-6" />
              Ferramentas Criativas
            </h2>

            <div className="space-y-4">
              <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">🎯 Colocar Bloco</h3>
                <p className="text-sm text-gray-700">
                  Modo padrão. Clica no vazio para adicionar um novo bloco da cor selecionada.
                </p>
              </div>

              <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">🗑️ Remover Bloco</h3>
                <p className="text-sm text-gray-700">
                  Clica em qualquer bloco para o remover. Perfeito para corrigir erros!
                </p>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">🎨 Pincel</h3>
                <p className="text-sm text-gray-700 mb-2">
                  Ferramenta poderosa que pinta múltiplos blocos de uma vez! Ajusta o tamanho do pincel (1x1 até 5x5) para pintar áreas maiores rapidamente.
                </p>
                <p className="text-xs text-purple-600 font-semibold">
                  💡 Dica: Use tamanho 3x3 ou 5x5 para pintar estruturas grandes em segundos!
                </p>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">🧹 Borracha</h3>
                <p className="text-sm text-gray-700 mb-2">
                  Remove múltiplos blocos ao mesmo tempo! Seleciona o tamanho e clica para limpar áreas grandes.
                </p>
                <p className="text-xs text-purple-600 font-semibold">
                  💡 Dica: Perfeita para remover estruturas inteiras ou fazer espaço para novos designs!
                </p>
              </div>
            </div>
          </Card>

          {/* Achievements */}
          <Card className="p-6 border-pink-100">
            <h2 className="text-2xl font-bold text-pink-600 mb-4 flex items-center gap-2">
              <Trophy className="w-6 h-6" />
              Achievements e Desafios
            </h2>

            <div className="space-y-3">
              <p className="text-gray-700 mb-4">
                Completa desafios para desbloquear achievements especiais! Quanto mais construíres, mais achievements vais conquistar.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                  <p className="font-semibold text-gray-800 text-sm">⭐ Primeiro Passo</p>
                  <p className="text-xs text-gray-600">Coloca o teu primeiro bloco</p>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                  <p className="font-semibold text-gray-800 text-sm">🏆 Construtora</p>
                  <p className="text-xs text-gray-600">Coloca 10 blocos</p>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                  <p className="font-semibold text-gray-800 text-sm">🏗️ Arquiteta</p>
                  <p className="text-xs text-gray-600">Coloca 25 blocos</p>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                  <p className="font-semibold text-gray-800 text-sm">👑 Mestra Construtora</p>
                  <p className="text-xs text-gray-600">Coloca 50 blocos</p>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                  <p className="font-semibold text-gray-800 text-sm">☁️ Toca o Céu</p>
                  <p className="text-xs text-gray-600">Constrói uma torre com altura 10</p>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                  <p className="font-semibold text-gray-800 text-sm">🌈 Arco-Íris</p>
                  <p className="text-xs text-gray-600">Usa 5 cores diferentes</p>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                  <p className="font-semibold text-gray-800 text-sm">🎨 Artista</p>
                  <p className="text-xs text-gray-600">Usa todas as 8 cores</p>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                  <p className="font-semibold text-gray-800 text-sm">🗺️ Exploradora</p>
                  <p className="text-xs text-gray-600">Coloca blocos em 3 alturas diferentes</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Dicas Gerais */}
          <Card className="p-6 border-pink-100 bg-gradient-to-br from-pink-50 to-purple-50">
            <h2 className="text-2xl font-bold text-pink-600 mb-4 flex items-center gap-2">
              <Zap className="w-6 h-6" />
              Dicas Profissionais
            </h2>

            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="text-pink-500 font-bold">✨</span>
                <span>Combina o pincel com diferentes tamanhos para criar padrões interessantes</span>
              </li>
              <li className="flex gap-3">
                <span className="text-pink-500 font-bold">✨</span>
                <span>Usa a borracha para "esculpir" estruturas - remove blocos para criar formas</span>
              </li>
              <li className="flex gap-3">
                <span className="text-pink-500 font-bold">✨</span>
                <span>Gira a câmera enquanto construís para ter uma melhor perspetiva</span>
              </li>
              <li className="flex gap-3">
                <span className="text-pink-500 font-bold">✨</span>
                <span>Tenta alcançar todos os achievements para desbloquear o verdadeiro potencial criativo!</span>
              </li>
              <li className="flex gap-3">
                <span className="text-pink-500 font-bold">✨</span>
                <span>Não há limite - cria o quanto quiseres e experimenta diferentes combinações</span>
              </li>
            </ul>
          </Card>

          {/* Botão de Voltar */}
          <div className="flex justify-center pt-4">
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
