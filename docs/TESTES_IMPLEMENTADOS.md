# Testes Implementados - Doutor Agenda

Documentação dos testes que já foram criados no projeto.

## 📋 Visão Geral

Atualmente, o projeto possui **3 arquivos de teste** implementados, cobrindo funções auxiliares e validações de formulários.

## ✅ Testes de Helpers

### 1. `helpers/time.test.ts`

**O que testa:** Função `generateTimeSlots()` que gera horários disponíveis para agendamento.

**O que a função faz:**
- Gera uma lista de horários de 30 em 30 minutos
- Começa às 05:00 e termina às 23:30
- Retorna horários no formato "HH:mm:ss"

**Testes implementados:**

1. ✅ **Gera 38 slots de horário**
   - Verifica se são gerados exatamente 38 horários
   - Primeiro horário: 05:00:00
   - Último horário: 23:30:00

2. ✅ **Formato correto dos horários**
   - Cada horário deve estar no formato "HH:mm:ss"
   - Exemplo: "08:00:00", "14:30:00"

3. ✅ **Intervalos de 30 minutos**
   - Verifica se entre cada horário há exatamente 30 minutos de diferença
   - Exemplo: 08:00 → 08:30 → 09:00

4. ✅ **Horário inicial correto**
   - Verifica se começa às 05:00:00

5. ✅ **Horário final correto**
   - Verifica se termina às 23:30:00

**Resultado esperado:**
- Todos os testes devem passar
- A função gera corretamente os horários para seleção em formulários de agendamento

---

### 2. `helpers/currency.test.ts`

**O que testa:** Função `formatCurrencyInCents()` que formata valores em centavos para reais brasileiros.

**O que a função faz:**
- Converte valores em centavos para formato de moeda brasileira
- Exemplo: 15000 centavos → "R$ 150,00"

**Testes implementados:**

1. ✅ **Formatação básica**
   - 15000 centavos → "R$ 150,00"
   - 100 centavos → "R$ 1,00"
   - 1 centavo → "R$ 0,01"

2. ✅ **Valores grandes**
   - 100000 centavos → "R$ 1.000,00" (com ponto para milhares)
   - 1500000 centavos → "R$ 15.000,00"

3. ✅ **Valor zero**
   - 0 centavos → "R$ 0,00"

4. ✅ **Valores com centavos**
   - 150 centavos → "R$ 1,50"
   - 99 centavos → "R$ 0,99"

5. ✅ **Formato brasileiro**
   - Verifica se usa vírgula para decimais
   - Verifica se usa ponto para milhares
   - Verifica se inclui o símbolo "R$"

**Resultado esperado:**
- Todos os testes devem passar
- A função formata corretamente valores monetários em toda a aplicação

---

## ✅ Testes de Validação (Schemas)

### 3. `actions/upsert-doctor/schema.test.ts`

**O que testa:** Schema de validação `upsertDoctorSchema` usado no formulário de criação/edição de médicos.

**O que o schema faz:**
- Valida os dados do formulário antes de salvar
- Garante que todos os campos obrigatórios estão preenchidos
- Verifica se os valores estão no formato correto
- Aplica regras de negócio (ex: horário de término não pode ser antes do início)

**Campos validados:**
- `name` - Nome do médico (obrigatório)
- `specialty` - Especialidade (obrigatório)
- `appointmentPriceInCents` - Preço da consulta (obrigatório, deve ser positivo)
- `availableFromWeekDay` - Dia da semana inicial (0-6)
- `availableToWeekDay` - Dia da semana final (0-6)
- `availableFromTime` - Horário inicial (obrigatório)
- `availableToTime` - Horário final (obrigatório)
- `id` - ID do médico (opcional, usado apenas na edição)

**Testes implementados:**

1. ✅ **Aceita dados válidos**
   - Quando todos os campos estão corretos, a validação passa

2. ✅ **Rejeita nome vazio**
   - Não aceita string vazia
   - Não aceita apenas espaços em branco

3. ✅ **Rejeita especialidade vazia**
   - Não aceita string vazia

4. ✅ **Rejeita preço zero ou negativo**
   - Preço deve ser maior que zero

5. ✅ **Rejeita horário de término anterior ao início**
   - Exemplo: início 18:00 e término 08:00 → inválido

6. ✅ **Rejeita horários iguais**
   - Horário de início e término não podem ser iguais

7. ✅ **Aceita ID válido (opcional)**
   - Se fornecido, deve ser um UUID válido
   - Exemplo: "123e4567-e89b-12d3-a456-426614174000"

8. ✅ **Rejeita ID inválido**
   - Não aceita strings que não são UUIDs válidos

9. ✅ **Aceita dados sem ID (criação)**
   - ID é opcional, usado apenas na edição

10. ✅ **Valida dias da semana**
    - Deve estar entre 0 (domingo) e 6 (sábado)
    - Rejeita valores negativos ou maiores que 6

11. ✅ **Remove espaços em branco**
    - Remove espaços no início e fim do nome e especialidade
    - Exemplo: "  Dr. João  " → "Dr. João"

**Resultado esperado:**
- Todos os testes devem passar
- O formulário valida corretamente antes de salvar
- Usuários recebem mensagens de erro apropriadas

---

## 📊 Resumo

| Arquivo | Função Testada | Testes | Status |
|---------|---------------|--------|--------|
| `helpers/time.test.ts` | `generateTimeSlots()` | 5 | ✅ |
| `helpers/currency.test.ts` | `formatCurrencyInCents()` | 5 | ✅ |
| `actions/upsert-doctor/schema.test.ts` | `upsertDoctorSchema` | 11 | ✅ |
| **Total** | **3 funções** | **21 testes** | **✅** |

## 🎯 Cobertura Atual

**Funções testadas:**
- ✅ Geração de horários
- ✅ Formatação de moeda
- ✅ Validação de formulário de médico

**O que ainda precisa ser testado:**
- ⏳ Componentes React (DoctorCard, PatientCard, etc.)
- ⏳ Server Actions (upsertDoctor, addAppointment, etc.)
- ⏳ Outros helpers e utilitários
- ⏳ Fluxos de integração

## 🚀 Como Executar

Para ver os testes em ação:

```bash
# Executar todos os testes
npm test

# Executar apenas testes de helpers
npm test -- helpers

# Executar apenas testes de schema
npm test -- schema

# Ver cobertura de código
npm run test:coverage
```

## 📝 Notas

- Todos os testes estão passando ✅
- Os testes são executados automaticamente em CI/CD
- Novos testes devem seguir o mesmo padrão dos existentes
- Consulte `docs/TESTING.md` para aprender a criar novos testes

---

**Última atualização**: 2024

