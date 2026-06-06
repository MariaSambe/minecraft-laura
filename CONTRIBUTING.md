# Guia de Contribuição

Obrigado por considerar contribuir para Laura's Pink World! Este documento fornece diretrizes e instruções para contribuir ao projeto.

## Código de Conduta

Este projeto e todos os participantes estão sujeitos ao nosso Código de Conduta. Ao participar, espera-se que mantenhas um ambiente respeitoso e inclusivo.

## Como Contribuir

### Reportar Bugs

Antes de criar um relatório de bug, verifica a lista de issues para garantir que o problema ainda não foi reportado. Se encontrares um bug:

1. **Use um título descritivo** para identificar o problema
2. **Descreve os passos exatos** para reproduzir o problema
3. **Fornece exemplos específicos** para demonstrar os passos
4. **Descreve o comportamento observado** e explica qual era o comportamento esperado
5. **Inclui screenshots ou GIFs** se possível
6. **Menciona tua versão do Node.js e do navegador**

### Sugerir Melhorias

Sugestões de melhorias são sempre bem-vindas! Para sugerir uma melhoria:

1. Use um título descritivo
2. Fornece uma descrição detalhada da melhoria sugerida
3. Explica por que essa melhoria seria útil
4. Menciona exemplos de como outras aplicações implementam essa funcionalidade

### Pull Requests

- Preenche o template de PR fornecido
- Segue os padrões de código do projeto
- Inclui testes apropriados
- Atualiza a documentação conforme necessário
- Termina todos os arquivos com uma newline

## Padrões de Desenvolvimento

### Estrutura de Código

```typescript
// 1. Imports (ordenados alfabeticamente)
import React from 'react';
import { Button } from '@/components/ui/button';

// 2. Tipos e Interfaces
interface ComponentProps {
  title: string;
  onAction?: () => void;
}

// 3. Componente
export const MyComponent: React.FC<ComponentProps> = ({ title, onAction }) => {
  // Lógica do componente
  return (
    <div>
      {/* JSX */}
    </div>
  );
};
```

### Convenções de Nomenclatura

- **Componentes**: PascalCase (ex: `GameEngine.tsx`)
- **Funções**: camelCase (ex: `handleBlockClick`)
- **Constantes**: UPPER_SNAKE_CASE (ex: `MAX_BRUSH_SIZE`)
- **Interfaces**: PascalCase com prefixo "I" (ex: `IGameState`)
- **Variáveis**: camelCase (ex: `selectedBlock`)

### Estilo de Código

- Use TypeScript para type safety
- Prefira functional components com hooks
- Mantenha componentes pequenos e focados
- Use Tailwind CSS para estilização
- Adiciona comentários para lógica complexa
- Segue o padrão ESLint do projeto

### Commits

- Use mensagens de commit descritivas em português
- Comece com um verbo no imperativo (ex: "Adiciona", "Corrige", "Refatora")
- Limite a primeira linha a 72 caracteres
- Referencie issues quando apropriado (ex: "Corrige #123")

Exemplos de boas mensagens de commit:

```
Adiciona sistema de achievements com notificações animadas
Corrige bug de renderização de blocos em altura máxima
Refatora componente GameEngine para melhor performance
```

### Testes

- Escreve testes para novas funcionalidades
- Garante que testes existentes continuam passando
- Mantenha cobertura de testes acima de 80%

### Documentação

- Atualiza README.md se adicionares novas features
- Adiciona comentários em código complexo
- Documenta novas APIs públicas
- Mantém ARCHITECTURE.md atualizado

## Processo de Review

1. Pelo menos um maintainer revê o PR
2. Mudanças podem ser solicitadas
3. Uma vez aprovado, o PR é mergeado
4. O branch é deletado automaticamente

## Configuração Local

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/minecraft-laura.git
cd minecraft-laura

# Instale dependências
pnpm install

# Inicie o servidor de desenvolvimento
pnpm dev

# Execute testes
pnpm test

# Verifique o build
pnpm build
```

## Dúvidas?

- Abre uma discussion no GitHub
- Contacta os maintainers
- Consulta a documentação existente

## Reconhecimento

Contribuidores são reconhecidos no arquivo [CONTRIBUTORS.md](./CONTRIBUTORS.md).

Obrigado por contribuir! 🎉
