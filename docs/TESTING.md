# Guia de Testes - Doutor Agenda

Guia simples para escrever e executar testes no projeto.

## 🚀 Como Começar

### 1. Instalar (só uma vez)

```bash
npm install --save-dev jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event @types/jest ts-jest
```

### 2. Executar Testes

```bash
npm test              # Roda todos os testes
npm run test:watch    # Roda e fica observando mudanças
npm run test:coverage # Mostra quanto do código está testado
```

## 📁 Onde Colocar os Testes

Coloque os testes na pasta `src/__tests__/`, organizando por tipo:

```
src/__tests__/
├── helpers/          # Testes de funções auxiliares
├── components/       # Testes de componentes
└── actions/          # Testes de ações do servidor
```

## ✍️ Como Escrever um Teste

### Exemplo 1: Testar uma Função

```typescript
import { formatCurrencyInCents } from '@/helpers/currency'

describe('formatCurrencyInCents', () => {
  it('deve formatar 15000 centavos como R$ 150,00', () => {
    const resultado = formatCurrencyInCents(15000)
    expect(resultado).toBe('R$ 150,00')
  })
})
```

### Exemplo 2: Testar Validação de Formulário

```typescript
import { upsertDoctorSchema } from '@/actions/upsert-doctor/schema'

describe('upsertDoctorSchema', () => {
  it('deve aceitar dados válidos', () => {
    const dados = { name: 'Dr. João', specialty: 'Cardiologia', /* ... */ }
    const resultado = upsertDoctorSchema.safeParse(dados)
    expect(resultado.success).toBe(true)
  })

  it('deve rejeitar nome vazio', () => {
    const dados = { name: '', specialty: 'Cardiologia', /* ... */ }
    const resultado = upsertDoctorSchema.safeParse(dados)
    expect(resultado.success).toBe(false)
  })
})
```

### Exemplo 3: Testar um Componente

```typescript
import { render, screen } from '@testing-library/react'
import MeuComponente from '@/path/to/component'

describe('MeuComponente', () => {
  it('deve mostrar o texto na tela', () => {
    render(<MeuComponente nome="João" />)
    expect(screen.getByText('João')).toBeInTheDocument()
  })
})
```

## ✅ Dicas Importantes

1. **Nomeie bem os testes**: Use nomes que expliquem o que está sendo testado
   - ❌ `it('teste 1', ...)`
   - ✅ `it('deve formatar moeda corretamente', ...)`

2. **Um teste, uma coisa**: Cada teste deve verificar apenas uma funcionalidade

3. **Teste o que o usuário vê**: Em componentes, teste o que aparece na tela, não detalhes internos

4. **Use nomes descritivos**: Prefira `getByText('Salvar')` ao invés de `getByTestId('btn')`

## 📊 Ver Cobertura de Testes

```bash
npm run test:coverage
```

Isso mostra quanto do código está coberto por testes. O ideal é ter mais de 80% de cobertura.

## 📝 Testes que Já Existem

- ✅ `helpers/time.test.ts` - Testa geração de horários
- ✅ `helpers/currency.test.ts` - Testa formatação de moeda
- ✅ `actions/upsert-doctor/schema.test.ts` - Testa validação de médico

Você pode usar esses como exemplo para criar novos testes.

## 🆘 Problemas Comuns

**Erro ao rodar testes?**
```bash
rm -rf node_modules
npm install
```

**Teste não encontra arquivo?**
- Verifique se o caminho do import está correto
- Certifique-se de que o arquivo existe

**Mock não funciona?**
- Verifique se está no `jest.setup.js`
- Ou coloque o mock no início do arquivo de teste

## 📚 Aprender Mais

- [Documentação do Jest](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/react)

---

**Dúvidas?** Consulte os testes existentes em `src/__tests__/` como exemplo.
