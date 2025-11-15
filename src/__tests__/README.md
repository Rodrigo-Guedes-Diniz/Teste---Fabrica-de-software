# Testes do Projeto

Esta pasta contém todos os testes do projeto Doutor Agenda.

## Estrutura

```
__tests__/
├── actions/          # Testes de Server Actions
├── components/       # Testes de componentes React
├── helpers/          # Testes de funções auxiliares
└── utils/            # Testes de utilitários
```

## Executando Testes

```bash
# Todos os testes
npm test

# Modo watch
npm run test:watch

# Com coverage
npm run test:coverage

# Teste específico
npm test -- helpers/time
```

## Convenções

- Arquivos de teste devem ter extensão `.test.ts` ou `.test.tsx`
- Testes devem estar próximos ao código que testam ou em `__tests__/`
- Use nomes descritivos: `describe('nomeDaFuncao', () => { ... })`
- Siga o padrão AAA: Arrange, Act, Assert

## Documentação Completa

Consulte [docs/TESTING.md](../../docs/TESTING.md) para documentação completa sobre testes.

