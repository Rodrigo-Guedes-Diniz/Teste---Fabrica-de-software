# Guia de Desenvolvimento

Este documento contém informações detalhadas para desenvolvedores que desejam contribuir ou entender melhor o funcionamento interno do projeto.

## 📋 Índice

- [Configuração do Ambiente](#configuração-do-ambiente)
- [Estrutura de Código](#estrutura-de-código)
- [Padrões de Desenvolvimento](#padrões-de-desenvolvimento)
- [Fluxos Principais](#fluxos-principais)
- [Testes](#testes)
- [Debugging](#debugging)
- [Troubleshooting](#troubleshooting)

---

## 🔧 Configuração do Ambiente

### Requisitos

- **Node.js**: 18.18+ (recomendado 20+)
- **PostgreSQL**: 14+
- **Git**: Para controle de versão

### Configuração Inicial

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd doutor-agenda
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure o banco de dados**

Crie um arquivo `.env` na raiz:
```env
DATABASE_URL=postgres://usuario:senha@localhost:5432/doutor_agenda
GOOGLE_CLIENT_ID=seu_client_id
GOOGLE_CLIENT_SECRET=seu_client_secret
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. **Crie o banco de dados**
```bash
createdb doutor_agenda
```

5. **Execute as migrações**
```bash
npx drizzle-kit push
```

6. **Inicie o servidor**
```bash
npm run dev
```

### Ferramentas Recomendadas

- **VS Code** com extensões:
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - TypeScript and JavaScript Language Features
- **Drizzle Studio**: Para visualizar o banco de dados
  ```bash
  npx drizzle-kit studio
  ```

---

## 📐 Estrutura de Código

### Organização de Arquivos

#### Server Actions

Todas as Server Actions seguem este padrão:

```
src/actions/action-name/
  ├── index.ts      # Implementação
  └── schema.ts     # Schema Zod
```

**Exemplo de schema.ts**:
```typescript
import { z } from "zod";

export const actionNameSchema = z.object({
  field1: z.string().min(1),
  field2: z.number().int().positive(),
});
```

**Exemplo de index.ts**:
```typescript
"use server";

import { actionClient } from "@/lib/next-safe-action";
import { actionNameSchema } from "./schema";

export const actionName = actionClient
  .schema(actionNameSchema)
  .action(async ({ parsedInput }) => {
    // 1. Autenticação
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) throw new Error("Unauthorized");

    // 2. Validação de negócio
    // ...

    // 3. Mutação
    // ...

    // 4. Revalidação
    revalidatePath("/path");
  });
```

#### Componentes de Página

Componentes específicos de uma página devem estar em `_components/`:

```
app/(protected)/feature/
  ├── _components/
  │   ├── feature-form.tsx
  │   └── feature-card.tsx
  └── page.tsx
```

#### Componentes Reutilizáveis

Componentes que podem ser usados em múltiplas páginas devem estar em `components/ui/` ou `components/`.

---

## 🎯 Padrões de Desenvolvimento

### TypeScript

#### Tipos Explícitos

Sempre defina tipos explícitos para funções e componentes:

```typescript
// ✅ Bom
interface Props {
  name: string;
  age: number;
}

function Component({ name, age }: Props) {
  // ...
}

// ❌ Evitar
function Component({ name, age }: any) {
  // ...
}
```

#### Tipos de Props

Use `interface` para props de componentes:

```typescript
interface DoctorCardProps {
  doctor: {
    id: string;
    name: string;
    specialty: string;
  };
  onEdit?: (id: string) => void;
}
```

### React

#### Server Components vs Client Components

- **Server Components** (padrão): Use para dados que vêm do servidor
- **Client Components** (`"use client"`): Use apenas quando necessário (interatividade, hooks, etc.)

```typescript
// Server Component (padrão)
export default async function Page() {
  const data = await fetchData();
  return <div>{data}</div>;
}

// Client Component (quando necessário)
"use client";

export default function InteractiveComponent() {
  const [state, setState] = useState();
  return <button onClick={() => setState(...)}>Click</button>;
}
```

#### Hooks

Use hooks apenas em Client Components:

```typescript
"use client";

import { useState, useEffect } from "react";

export function Component() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    // ...
  }, []);
  
  return <div>{data}</div>;
}
```

### Formulários

#### Estrutura Padrão

```typescript
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAction } from "next-safe-action/hooks";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { actionName } from "@/actions/action-name";
import { actionNameSchema } from "@/actions/action-name/schema";

export function FormComponent() {
  const { execute, status } = useAction(actionName);
  
  const form = useForm({
    resolver: zodResolver(actionNameSchema),
    defaultValues: {
      // ...
    },
  });

  const onSubmit = (data: z.infer<typeof actionNameSchema>) => {
    execute(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="field"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Label</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={status === "executing"}>
          Enviar
        </Button>
      </form>
    </Form>
  );
}
```

### Banco de Dados

#### Queries

Use Drizzle ORM para queries:

```typescript
import { db } from "@/db";
import { doctorsTable } from "@/db/schema";
import { eq, and } from "drizzle-orm";

// Query simples
const doctors = await db
  .select()
  .from(doctorsTable)
  .where(eq(doctorsTable.clinicId, clinicId));

// Query com relações
const doctors = await db.query.doctorsTable.findMany({
  where: eq(doctorsTable.clinicId, clinicId),
  with: {
    appointments: true,
  },
});
```

#### Mutations

```typescript
// Insert
await db.insert(doctorsTable).values({
  name: "Dr. João",
  clinicId: clinicId,
  // ...
});

// Update
await db
  .update(doctorsTable)
  .set({ name: "Dr. João Silva" })
  .where(eq(doctorsTable.id, doctorId));

// Delete
await db
  .delete(doctorsTable)
  .where(eq(doctorsTable.id, doctorId));
```

### Estilização

#### Tailwind CSS

Use classes Tailwind para estilização:

```typescript
<div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow">
  <h2 className="text-xl font-semibold">Título</h2>
</div>
```

#### Componentes shadcn/ui

Sempre prefira componentes do shadcn/ui:

```typescript
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Título</CardTitle>
  </CardHeader>
  <CardContent>
    Conteúdo
  </CardContent>
</Card>
```

---

## 🔄 Fluxos Principais

### Fluxo de Criação de Agendamento

1. **Usuário seleciona médico e data**
   - Componente: `AddAppointmentForm`
   - Action: `getAvailableTimes`

2. **Sistema busca horários disponíveis**
   - Verifica disponibilidade do médico (dias da semana e horários)
   - Remove horários já agendados
   - Retorna lista de horários disponíveis

3. **Usuário seleciona horário e paciente**
   - Validação no frontend (Zod)
   - Validação no backend (Server Action)

4. **Criação do agendamento**
   - Action: `addAppointment`
   - Validações:
     - Médico existe e pertence à clínica
     - Paciente existe e pertence à clínica
     - Horário está disponível
     - Horário está dentro da disponibilidade do médico

5. **Revalidação e atualização da UI**
   - `revalidatePath("/appointments")`
   - Atualização automática via React Query

### Fluxo de Autenticação

1. **Login**
   - Usuário preenche formulário
   - `authClient.signIn.email()` ou `authClient.signIn.social()`
   - BetterAuth valida credenciais
   - Sessão é criada

2. **Verificação de Clínica**
   - Middleware verifica se usuário tem clínica
   - Se não tem → redireciona para `/clinic-form`
   - Se tem → continua para rota solicitada

3. **Sessão Customizada**
   - Plugin `customSession` enriquece sessão com dados da clínica
   - Dados disponíveis em `session.user.clinic`

### Fluxo de Disponibilidade

1. **Definição de Disponibilidade (Médico)**
   - Médico define:
     - Dias da semana (ex: Segunda a Sexta)
     - Horário inicial (ex: 08:00)
     - Horário final (ex: 18:00)

2. **Geração de Time Slots**
   - Função `generateTimeSlots()` gera slots de 30 em 30 minutos
   - De 05:00 às 23:30

3. **Filtragem de Horários Disponíveis**
   - Filtra por dia da semana do médico
   - Filtra por horário (dentro da janela do médico)
   - Remove horários já agendados
   - Retorna apenas horários disponíveis

---

## 🧪 Testes

### Estrutura de Testes (Futuro)

```
src/
  ├── __tests__/
  │   ├── actions/
  │   ├── components/
  │   └── utils/
  └── ...
```

### Testes Manuais

Antes de fazer commit, teste manualmente:

1. **Autenticação**
   - Login com e-mail/senha
   - Login com Google
   - Logout

2. **CRUD de Médicos**
   - Criar médico
   - Editar médico
   - Deletar médico
   - Validar campos obrigatórios

3. **CRUD de Pacientes**
   - Criar paciente
   - Editar paciente
   - Deletar paciente

4. **Agendamentos**
   - Criar agendamento
   - Verificar disponibilidade
   - Cancelar agendamento
   - Validar conflitos de horário

5. **Dashboard**
   - Verificar estatísticas
   - Testar filtros de data
   - Verificar gráficos

---

## 🐛 Debugging

### Logs

Use `console.log` para debugging (remover antes de commit):

```typescript
console.log("Debug:", { data, session });
```

### Drizzle Studio

Visualize o banco de dados:

```bash
npx drizzle-kit studio
```

### React DevTools

Use React DevTools para inspecionar componentes e estado.

### Next.js DevTools

Use as ferramentas de desenvolvimento do Next.js:
- Network tab
- Console
- React Components

### Erros Comuns

#### "Unauthorized"

- Verifique se o usuário está autenticado
- Verifique se a sessão está válida
- Verifique se o usuário tem clínica

#### "Clinic not found"

- Verifique se o usuário está vinculado a uma clínica
- Verifique se `session.user.clinic` existe

#### Erros de Validação Zod

- Verifique o schema em `schema.ts`
- Verifique os dados sendo enviados
- Use `console.log` para inspecionar `parsedInput`

#### Erros de Banco de Dados

- Verifique a conexão (`DATABASE_URL`)
- Verifique se as tabelas existem (`npx drizzle-kit push`)
- Verifique os tipos dos dados

---

## 🔍 Troubleshooting

### Problema: Banco de dados não conecta

**Solução**:
1. Verifique `DATABASE_URL` no `.env`
2. Verifique se o PostgreSQL está rodando
3. Verifique se o banco existe: `psql -l`
4. Teste a conexão: `psql $DATABASE_URL`

### Problema: Migrações não aplicam

**Solução**:
1. Verifique se o schema está correto
2. Execute `npx drizzle-kit push` novamente
3. Verifique logs de erro
4. Se necessário, recrie o banco: `dropdb doutor_agenda && createdb doutor_agenda`

### Problema: Autenticação não funciona

**Solução**:
1. Verifique variáveis de ambiente (`GOOGLE_CLIENT_ID`, etc.)
2. Verifique se as rotas da API estão corretas
3. Verifique o console do navegador para erros
4. Verifique se o BetterAuth está configurado corretamente

### Problema: Build falha

**Solução**:
1. Limpe o cache: `rm -rf .next`
2. Reinstale dependências: `rm -rf node_modules && npm install`
3. Verifique erros de TypeScript: `npx tsc --noEmit`
4. Verifique erros de lint: `npm run lint`

### Problema: Componentes não renderizam

**Solução**:
1. Verifique se é Server Component ou Client Component
2. Verifique se os imports estão corretos
3. Verifique o console do navegador
4. Verifique se há erros de TypeScript

---

## 📚 Recursos Adicionais

### Documentação Interna

- [README.md](../README.md) - Documentação principal
- [API.md](../API.md) - Documentação da API REST

### Links Úteis

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Drizzle ORM Docs](https://orm.drizzle.team/docs)
- [BetterAuth Docs](https://www.better-auth.com/docs)
- [shadcn/ui Docs](https://ui.shadcn.com)

---

**Última atualização**: 2024

