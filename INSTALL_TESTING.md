# Instalação de Testes - Doutor Agenda

Guia rápido para configurar testes no projeto.

## 📦 Instalação

Execute o comando abaixo para instalar todas as dependências necessárias:

```bash
npm install --save-dev \
  jest \
  jest-environment-jsdom \
  @testing-library/react \
  @testing-library/jest-dom \
  @testing-library/user-event \
  @types/jest \
  ts-jest
```

## ✅ Verificação

Após a instalação, verifique se tudo está funcionando:

```bash
npm test
```

Você deve ver os testes sendo executados (mesmo que não haja nenhum ainda).

## 📝 Próximos Passos

1. **Leia a documentação completa**: [docs/TESTING.md](./docs/TESTING.md)
2. **Execute os testes de exemplo**: `npm test`
3. **Crie seus próprios testes**: Siga os exemplos em `src/__tests__/`

## 🚀 Comandos Disponíveis

```bash
npm test              # Executa todos os testes
npm run test:watch    # Modo watch (re-executa ao salvar)
npm run test:coverage # Gera relatório de cobertura
npm run test:ci       # Para CI/CD (com coverage)
```

## 📚 Estrutura Criada

Após seguir este guia, você terá:

- ✅ `jest.config.js` - Configuração do Jest
- ✅ `jest.setup.js` - Setup dos testes
- ✅ `src/__tests__/` - Pasta com testes de exemplo
- ✅ Scripts no `package.json`

## 🆘 Problemas?

Consulte a seção de troubleshooting em [docs/TESTING.md](./docs/TESTING.md)

