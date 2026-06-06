# Política de Segurança

## Reportar Vulnerabilidades

Se descobrires uma vulnerabilidade de segurança, **não** a reportes publicamente em issues ou discussions. Em vez disso, por favor envia um email para o maintainer principal com os detalhes.

Inclui o máximo de informação possível:

- Descrição da vulnerabilidade
- Passos para reproduzir
- Impacto potencial
- Sugestões de correção (se tiveres)

Faremos o nosso melhor para responder e resolver a questão rapidamente.

## Práticas de Segurança

### Dependências

- Mantemos as dependências atualizadas
- Executamos auditorias de segurança regularmente
- Monitoramos avisos de segurança

### Código

- Validação de entrada (tipos TypeScript)
- Sem armazenamento de dados sensíveis
- Sem acesso a APIs externas (offline-first)
- Content Security Policy headers

### Dados do Utilizador

- Nenhum dado é enviado para servidores
- Tudo funciona localmente no navegador
- Nenhuma rastreamento de utilizador

## Versões Suportadas

| Versão | Suportada |
|--------|-----------|
| 1.0.x  | ✅ Sim    |
| < 1.0  | ❌ Não    |

## Disclosure Responsável

Agradecemos a divulgação responsável de vulnerabilidades. Pedimos que:

1. Não divulgues a vulnerabilidade publicamente até que tenhamos tido tempo de a corrigir
2. Nos dês tempo razoável (30 dias) para preparar uma correção
3. Trabalhes connosco para entender e resolver o problema

## Segurança do Navegador

Este projeto é uma aplicação web que funciona inteiramente no navegador. Segue as melhores práticas de segurança web:

- Sem requisições cross-origin
- Sem armazenamento de cookies sensíveis
- Sem acesso a APIs do sistema
- Sem downloads automáticos

## Contato

Para questões de segurança, contacta os maintainers através de email privado.

---

Obrigado por ajudares a manter Laura's Pink World seguro! 🔒
