# Laura's Pink World 🎮✨

Um jogo de construção 3D estilo Minecraft com tema pastel feminino, desenvolvido com React, Three.js e Tailwind CSS. Perfeito para crianças explorarem sua criatividade através da construção de estruturas coloridas em um ambiente encantador.

## 📋 Características

- **Motor 3D Interativo**: Renderização 3D de blocos isométricos usando Three.js
- **8 Tipos de Blocos Coloridos**: Paleta pastel cuidadosamente selecionada (Rosa, Lavanda, Menta, Pêssego, Azul Claro, Amarelo Pálido, Ouro Rosa, Roxo Suave)
- **Ferramentas Criativas Avançadas**:
  - Colocação e remoção individual de blocos
  - Pincel com tamanhos ajustáveis (1x1 até 5x5) para pintar múltiplos blocos
  - Borracha para remover áreas grandes rapidamente
- **Sistema de Achievements**: 8 achievements desbloqueáveis que motivam a exploração criativa
- **Estatísticas em Tempo Real**: Acompanhamento de blocos, cores usadas e altura máxima
- **Interface Feminina e Acessível**: Design pastel encantador com animações suaves
- **Efeitos Sonoros**: Sons suaves para interações do jogo
- **Partículas Mágicas**: Animações de fundo com corações, estrelas e brilhos
- **Tutorial Completo**: Instruções detalhadas sobre todas as funcionalidades

## 🎯 Casos de Uso

- **Educação Infantil**: Desenvolvimento de criatividade e habilidades espaciais
- **Entretenimento**: Jogo relaxante para crianças explorarem construção 3D
- **Terapia Criativa**: Ambiente seguro para expressão artística
- **Prototipagem de Ideias**: Ferramenta para visualizar conceitos de construção

## 🚀 Começar Rápido

### Pré-requisitos

- Node.js 18+ 
- pnpm 10.4.1+

### Instalação

```bash
# Clonar o repositório
git clone https://github.com/seu-usuario/minecraft-laura.git
cd minecraft-laura

# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm dev
```

O jogo estará disponível em `http://localhost:3000`

### Build para Produção

```bash
pnpm build
pnpm start
```

## 📁 Estrutura do Projeto

```
minecraft-laura/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── GameEngine.tsx          # Motor 3D principal
│   │   │   ├── CreativeTools.tsx       # Ferramentas (Pincel, Borracha)
│   │   │   ├── Achievements.tsx        # Sistema de achievements
│   │   │   ├── Inventory.tsx           # Seletor de blocos
│   │   │   ├── GameStats.tsx           # Estatísticas
│   │   │   ├── SoundEffects.tsx        # Efeitos sonoros
│   │   │   └── MagicParticles.tsx      # Partículas de fundo
│   │   ├── pages/
│   │   │   ├── Home.tsx                # Página principal do jogo
│   │   │   ├── Instructions.tsx        # Instruções básicas
│   │   │   └── TutorialExpanded.tsx    # Tutorial completo
│   │   ├── App.tsx                     # Router principal
│   │   ├── index.css                   # Estilos globais
│   │   └── animations.css              # Animações customizadas
│   ├── public/
│   └── index.html
├── server/
│   └── index.ts                        # Servidor Express
├── package.json
└── README.md
```

## 🎮 Como Jogar

### Controles Básicos

| Ação | Controle |
|------|----------|
| Girar Câmera | Arrastar mouse |
| Colocar Bloco | Clique no vazio |
| Remover Bloco | Clique no bloco |
| Selecionar Cor | Clique no painel lateral |

### Ferramentas Criativas

**Pincel**: Pinta múltiplos blocos simultaneamente. Ajusta o tamanho (1x1 até 5x5) para cobrir áreas maiores rapidamente.

**Borracha**: Remove múltiplos blocos de uma vez. Ideal para "esculpir" estruturas ou limpar áreas grandes.

### Achievements

Completa desafios para desbloquear achievements:

- **Primeiro Passo**: Coloca o teu primeiro bloco
- **Construtora**: Coloca 10 blocos
- **Arquiteta**: Coloca 25 blocos
- **Mestra Construtora**: Coloca 50 blocos
- **Toca o Céu**: Constrói uma torre com altura 10
- **Arco-Íris**: Usa 5 cores diferentes
- **Artista**: Usa todas as 8 cores
- **Exploradora**: Coloca blocos em 3 alturas diferentes

## 🛠️ Stack Tecnológico

| Tecnologia | Versão | Propósito |
|-----------|--------|----------|
| React | 19.2.1 | Framework UI |
| Three.js | Latest | Renderização 3D |
| Tailwind CSS | 4.1.14 | Estilização |
| TypeScript | 5.6.3 | Type safety |
| Vite | 7.1.7 | Build tool |
| Wouter | 3.3.5 | Roteamento |
| shadcn/ui | Latest | Componentes UI |

## 🎨 Design e Filosofia

O projeto segue uma filosofia de **Pastel Dream - Minimalismo Encantado**:

- **Paleta de Cores**: Rosa claro, lavanda, menta e branco para criar um ambiente calmo e inspirador
- **Tipografia**: Fredoka (títulos) e Poppins (corpo) para uma aparência moderna e amigável
- **Animações**: Suaves e satisfatórias, com transições de 200-300ms
- **Acessibilidade**: Interface intuitiva para crianças, com feedback visual claro

## 📊 Performance

- Renderização otimizada com Three.js (GPU acceleration)
- Lazy loading de componentes
- Animações apenas em GPU (transform e opacity)
- Tamanho do bundle: ~150KB (gzipped)

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor, leia [CONTRIBUTING.md](./CONTRIBUTING.md) para detalhes sobre nosso processo de desenvolvimento.

### Passos para Contribuir

1. Fork o repositório
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está licenciado sob a MIT License - veja o arquivo [LICENSE](./LICENSE) para detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ para Laura explorar sua criatividade.

## 🙏 Agradecimentos

- React community por ferramentas incríveis
- Three.js pela renderização 3D
- Tailwind CSS pela estilização eficiente
- shadcn/ui pelos componentes de qualidade

## 📞 Suporte

Se encontrares algum problema ou tiveres sugestões, por favor abre uma [issue](https://github.com/seu-usuario/minecraft-laura/issues).

## 🔮 Roadmap Futuro

- [ ] Galeria de criações (salvar/carregar projetos)
- [ ] Modo multiplayer simples (compartilhar construções)
- [ ] Temas sazonais (Primavera, Verão, Outono, Inverno)
- [ ] Mais tipos de blocos especiais
- [ ] Sistema de desafios diários
- [ ] Exportar construções como imagens
- [ ] Modo escuro

---

**Desenvolvido com Manus** 🚀
