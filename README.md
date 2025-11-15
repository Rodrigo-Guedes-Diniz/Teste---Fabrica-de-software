# Doutor Agenda

Sistema completo de agendamento para clínicas médicas, construído com tecnologias modernas e melhores práticas de desenvolvimento web.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Stack Tecnológica](#stack-tecnológica)
- [Funcionalidades](#funcionalidades)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Instalação e Configuração](#instalação-e-configuração)
- [Arquitetura](#arquitetura)
- [Banco de Dados](#banco-de-dados)
- [Autenticação](#autenticação)
- [Server Actions](#server-actions)
- [Componentes e UI](#componentes-e-ui)
- [API REST](#api-rest)
- [Padrões e Convenções](#padrões-e-convenções)
- [Scripts Disponíveis](#scripts-disponíveis)
- [Deploy](#deploy)
- [Contribuindo](#contribuindo)

---

## 🎯 Visão Geral

O **Doutor Agenda** é uma aplicação web moderna para gerenciamento de clínicas médicas, permitindo:

- **Gestão de Clínicas**: Criação e configuração de clínicas
- **Gestão de Médicos**: Cadastro de médicos com especialidades, horários de disponibilidade e preços de consulta
- **Gestão de Pacientes**: Cadastro completo de pacientes com informações de contato
- **Agendamentos**: Sistema completo de agendamento com verificação de disponibilidade
- **Dashboard**: Visão geral com estatísticas, gráficos e relatórios
- **Autenticação**: Login seguro com e-mail/senha e OAuth (Google)

### Modelo de Domínio

- **Clínicas** possuem **médicos** e **pacientes**
- **Pacientes** fazem **agendamentos** com **médicos**
- **Médicos** possuem disponibilidade definida por:
  - Faixa de dias da semana (ex: Segunda a Sexta)
  - Janelas de horário (ex: 08:00 às 18:00)
- **Agendamentos** são vinculados a uma clínica, médico e paciente, com data/hora e preço

---

## 🛠 Stack Tecnológica

### Core
- **[Next.js 15](https://nextjs.org/)** - Framework React com App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Tipagem estática
- **[React 19](https://react.dev/)** - Biblioteca UI

### Estilização
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Framework CSS utility-first
- **[shadcn/ui](https://ui.shadcn.com/)** - Componentes UI acessíveis e customizáveis
- **[lucide-react](https://lucide.dev/)** - Ícones

### Formulários e Validação
- **[React Hook Form](https://react-hook-form.com/)** - Gerenciamento de formulários
- **[Zod](https://zod.dev/)** - Validação de schemas
- **[@hookform/resolvers](https://github.com/react-hook-form/resolvers)** - Integração RHF + Zod
- **[react-number-format](https://github.com/s-yadav/react-number-format)** - Máscaras de input

### Estado e Dados
- **[TanStack Query](https://tanstack.com/query/latest)** - Gerenciamento de estado remoto
- **[nuqs](https://github.com/47ng/nuqs)** - Gerenciamento de estado na URL

### Autenticação
- **[BetterAuth](https://www.better-auth.com/)** - Autenticação completa com adapters
  - E-mail/senha
  - OAuth (Google)
  - Sessões customizadas

### Banco de Dados
- **[PostgreSQL](https://www.postgresql.org/)** - Banco de dados relacional
- **[Drizzle ORM](https://orm.drizzle.team/)** - ORM type-safe
- **[Drizzle Kit](https://orm.drizzle.team/kit-docs/overview)** - Migrações e ferramentas

### Ações do Servidor
- **[next-safe-action](https://next-safe-action.dev/)** - Server Actions type-safe

### Utilitários
- **[dayjs](https://day.js.org/)** - Manipulação de datas (com plugins UTC e timezone)
- **[date-fns](https://date-fns.org/)** - Utilitários de data
- **[sonner](https://sonner.emilkowal.ski/)** - Notificações toast
- **[recharts](https://recharts.org/)** - Gráficos e visualizações

### Qualidade de Código
- **[ESLint](https://eslint.org/)** - Linter
- **[Prettier](https://prettier.io/)** - Formatador
- **[simple-import-sort](https://github.com/lydell/eslint-plugin-simple-import-sort)** - Ordenação automática de imports

---

## ✨ Funcionalidades

### Dashboard
- **Estatísticas Gerais**: Receita total, total de agendamentos, pacientes e médicos
- **Gráficos**: Visualização de agendamentos e receita por período
- **Top Médicos**: Ranking dos médicos com mais agendamentos
- **Top Especialidades**: Especialidades mais procuradas
- **Agendamentos do Dia**: Lista de agendamentos do dia atual
- **Filtro por Período**: Seleção de intervalo de datas para análise

### Gestão de Médicos
- Cadastro e edição de médicos
- Definição de especialidade
- Configuração de disponibilidade (dias da semana e horários)
- Definição de preço de consulta
- Upload de foto de perfil
- Visualização em cards ou lista

### Gestão de Pacientes
- Cadastro e edição de pacientes
- Informações de contato (e-mail e telefone)
- Registro de sexo
- Visualização em cards ou tabela

### Agendamentos
- Criação de agendamentos
- Verificação automática de disponibilidade
- Seleção de médico, paciente, data e horário
- Listagem com filtros
- Cancelamento de agendamentos
- Visualização de horários disponíveis por médico e data

### Autenticação
- Login com e-mail e senha
- Login com Google OAuth
- Cadastro de novos usuários
- Sessões persistentes
- Proteção de rotas

### Onboarding
- Criação de clínica para novos usuários
- Redirecionamento automático para criação de clínica quando necessário

---

## 📁 Estrutura do Projeto

```
doutor-agenda/
├── src/
│   ├── actions/                    # Server Actions (next-safe-action)
│   │   ├── add-appointment/
│   │   ├── create-clinic/
│   │   ├── delete-appointment/
│   │   ├── delete-doctor/
│   │   ├── delete-patient/
│   │   ├── get-available-times/
│   │   ├── upsert-doctor/
│   │   └── upsert-patient/
│   │
│   ├── app/                        # App Router (Next.js 15)
│   │   ├── (protected)/            # Rotas protegidas (requer autenticação)
│   │   │   ├── _components/        # Componentes compartilhados da área protegida
│   │   │   │   └── app-sidebar.tsx # Sidebar de navegação
│   │   │   ├── appointments/       # Página de agendamentos
│   │   │   ├── clinic-form/        # Formulário de criação de clínica
│   │   │   ├── dashboard/          # Dashboard principal
│   │   │   ├── doctors/            # Página de médicos
│   │   │   ├── patients/           # Página de pacientes
│   │   │   └── layout.tsx          # Layout da área protegida
│   │   │
│   │   ├── api/                    # Rotas API REST
│   │   │   ├── auth/               # Rotas de autenticação (BetterAuth)
│   │   │   └── v1/                 # API REST v1
│   │   │       ├── appointments/
│   │   │       ├── auth/
│   │   │       ├── doctors/
│   │   │       └── patients/
│   │   │
│   │   ├── authentication/         # Páginas de autenticação
│   │   │   ├── components/
│   │   │   │   ├── login-form.tsx
│   │   │   │   └── sign-up-form.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── layout.tsx              # Layout raiz
│   │   ├── page.tsx                # Página inicial
│   │   └── globals.css             # Estilos globais (Tailwind)
│   │
│   ├── components/
│   │   └── ui/                     # Componentes UI (shadcn/ui)
│   │       ├── alert-dialog.tsx
│   │       ├── avatar.tsx
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── calendar.tsx
│   │       ├── card.tsx
│   │       ├── chart.tsx
│   │       ├── data-table.tsx
│   │       ├── dialog.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── form.tsx            # Wrapper RHF + shadcn
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── page-container.tsx  # Container padrão de páginas
│   │       ├── popover.tsx
│   │       ├── progress.tsx
│   │       ├── select.tsx
│   │       ├── separator.tsx
│   │       ├── sheet.tsx
│   │       ├── sidebar.tsx
│   │       ├── skeleton.tsx
│   │       ├── sonner.tsx
│   │       ├── table.tsx
│   │       ├── tabs.tsx
│   │       └── tooltip.tsx
│   │
│   ├── data/                       # Funções de acesso a dados
│   │   └── get-dashboard.ts        # Dados do dashboard
│   │
│   ├── db/                         # Banco de dados
│   │   ├── index.ts                # Cliente Drizzle
│   │   └── schema.ts               # Schema do banco (tabelas e relações)
│   │
│   ├── helpers/                    # Funções auxiliares
│   │   ├── currency.ts             # Formatação de moeda
│   │   └── time.ts                 # Geração de time slots
│   │
│   ├── hooks/                      # React Hooks customizados
│   │   └── use-mobile.ts           # Detecção de dispositivo móvel
│   │
│   ├── lib/                        # Bibliotecas e configurações
│   │   ├── api-auth.ts             # Autenticação para API
│   │   ├── api-response.ts         # Formatação de respostas da API
│   │   ├── auth.ts                 # Configuração BetterAuth
│   │   ├── auth-client.ts          # Cliente BetterAuth (frontend)
│   │   ├── next-safe-action.ts     # Cliente padrão de ações seguras
│   │   └── utils.ts                # Utilitários (cn, etc.)
│   │
│   └── providers/                  # Providers React
│       └── react-query.tsx         # Provider do TanStack Query
│
├── public/                         # Arquivos estáticos
├── drizzle.config.ts               # Configuração do Drizzle Kit
├── next.config.ts                  # Configuração do Next.js
├── package.json                    # Dependências e scripts
├── tsconfig.json                   # Configuração TypeScript
└── README.md                       # Este arquivo
```

---

## 🚀 Instalação e Configuração

### Pré-requisitos

- **Node.js** 18.18+ (recomendado 20+)
- **PostgreSQL** 14+
- **npm** ou **yarn** ou **pnpm**

### Passo a Passo

1. **Clone o repositório**

```bash
git clone <url-do-repositorio>
cd doutor-agenda
```

2. **Instale as dependências**

```bash
npm install
```

3. **Configure as variáveis de ambiente**

Crie um arquivo `.env` na raiz do projeto:

```env
# Banco de dados
DATABASE_URL=postgres://usuario:senha@localhost:5432/doutor_agenda

# Autenticação (Google OAuth)
GOOGLE_CLIENT_ID=seu_google_client_id
GOOGLE_CLIENT_SECRET=seu_google_client_secret

# URL da aplicação
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Nota**: Para obter as credenciais do Google OAuth:
1. Acesse o [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione um existente
3. Ative a API "Google+ API"
4. Crie credenciais OAuth 2.0
5. Adicione `http://localhost:3000/api/auth/callback/google` como URL de redirecionamento

4. **Configure o banco de dados**

Crie o banco de dados PostgreSQL:

```bash
createdb doutor_agenda
```

5. **Execute as migrações**

```bash
npx drizzle-kit push
```

Este comando criará todas as tabelas necessárias no banco de dados.

6. **Inicie o servidor de desenvolvimento**

```bash
npm run dev
```

7. **Acesse a aplicação**

Abra [http://localhost:3000](http://localhost:3000) no navegador.

---

## 🏗 Arquitetura

### App Router (Next.js 15)

O projeto utiliza o **App Router** do Next.js 15, que oferece:

- **Server Components** por padrão
- **Server Actions** para mutações de dados
- **Layouts aninhados** para estrutura de páginas
- **Loading e Error States** nativos
- **Streaming** para melhor performance

### Estrutura de Rotas

```
/                           → Página inicial (redireciona para dashboard ou auth)
/authentication             → Login e cadastro
/clinic-form                → Criação de clínica (onboarding)
/dashboard                  → Dashboard principal
/doctors                    → Lista de médicos
/patients                   → Lista de pacientes
/appointments               → Lista de agendamentos
/api/v1/*                   → API REST
/api/auth/*                 → Rotas de autenticação (BetterAuth)
```

### Fluxo de Autenticação

1. Usuário acessa a aplicação
2. Se não autenticado → redireciona para `/authentication`
3. Após login → verifica se possui clínica
4. Se não possui clínica → redireciona para `/clinic-form`
5. Se possui clínica → redireciona para `/dashboard`

### Proteção de Rotas

As rotas em `(protected)/` são protegidas através de:

```typescript
const session = await auth.api.getSession({ headers: await headers() });
if (!session?.user) {
  redirect("/authentication");
}
if (!session.user.clinic) {
  redirect("/clinic-form");
}
```

### Server Actions

Todas as mutações de dados são feitas através de **Server Actions** usando `next-safe-action`:

- Validação automática com Zod
- Type-safety end-to-end
- Tratamento de erros padronizado
- Revalidação automática de cache

Exemplo:

```typescript
export const upsertDoctor = actionClient
  .schema(upsertDoctorSchema)
  .action(async ({ parsedInput }) => {
    // Validação automática
    // Autenticação
    // Mutação no banco
    // Revalidação de cache
  });
```

---

## 🗄 Banco de Dados

### Schema

O banco de dados utiliza **Drizzle ORM** com PostgreSQL. O schema está definido em `src/db/schema.ts`.

#### Tabelas Principais

**users** - Usuários do sistema
- `id` (text, PK)
- `name` (text)
- `email` (text, unique)
- `emailVerified` (boolean)
- `image` (text, nullable)
- `createdAt`, `updatedAt` (timestamp)

**clinics** - Clínicas
- `id` (uuid, PK)
- `name` (text)
- `createdAt`, `updatedAt` (timestamp)

**users_to_clinics** - Relação muitos-para-muitos entre usuários e clínicas
- `userId` (text, FK → users.id)
- `clinicId` (uuid, FK → clinics.id)
- `createdAt`, `updatedAt` (timestamp)

**doctors** - Médicos
- `id` (uuid, PK)
- `clinicId` (uuid, FK → clinics.id)
- `name` (text)
- `avatarImageUrl` (text, nullable)
- `specialty` (text)
- `appointmentPriceInCents` (integer)
- `availableFromWeekDay` (integer) - 0=Domingo, 1=Segunda, ..., 6=Sábado
- `availableToWeekDay` (integer)
- `availableFromTime` (time) - Formato: "HH:mm:ss"
- `availableToTime` (time)
- `createdAt`, `updatedAt` (timestamp)

**patients** - Pacientes
- `id` (uuid, PK)
- `clinicId` (uuid, FK → clinics.id)
- `name` (text)
- `email` (text)
- `phoneNumber` (text)
- `sex` (enum: "male" | "female")
- `createdAt`, `updatedAt` (timestamp)

**appointments** - Agendamentos
- `id` (uuid, PK)
- `clinicId` (uuid, FK → clinics.id)
- `doctorId` (uuid, FK → doctors.id)
- `patientId` (uuid, FK → patients.id)
- `date` (timestamp)
- `appointmentPriceInCents` (integer)
- `createdAt`, `updatedAt` (timestamp)

#### Tabelas de Autenticação (BetterAuth)

- **sessions** - Sessões de usuários
- **accounts** - Contas OAuth e credenciais
- **verifications** - Tokens de verificação

### Relações

- `users` ↔ `clinics` (muitos-para-muitos via `users_to_clinics`)
- `clinics` → `doctors` (um-para-muitos)
- `clinics` → `patients` (um-para-muitos)
- `clinics` → `appointments` (um-para-muitos)
- `doctors` → `appointments` (um-para-muitos)
- `patients` → `appointments` (um-para-muitos)

### Migrações

Para aplicar mudanças no schema:

```bash
npx drizzle-kit push
```

Para gerar migrações SQL:

```bash
npx drizzle-kit generate
```

---

## 🔐 Autenticação

### BetterAuth

O projeto utiliza **BetterAuth** para autenticação, que oferece:

- Autenticação com e-mail/senha
- OAuth (Google)
- Sessões customizadas
- Integração com Drizzle ORM

### Configuração

A configuração está em `src/lib/auth.ts`:

```typescript
export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
  plugins: [
    customSession(async ({ user, session }) => {
      // Enriquece a sessão com dados da clínica
      // ...
    }),
  ],
  emailAndPassword: {
    enabled: true,
  },
});
```

### Sessão Customizada

A sessão é enriquecida com informações da clínica do usuário:

```typescript
{
  user: {
    id: string;
    name: string;
    email: string;
    clinic?: {
      id: string;
      name: string;
    };
  };
  session: Session;
}
```

### Uso no Frontend

```typescript
import { authClient } from "@/lib/auth-client";

// Login
await authClient.signIn.email({
  email: "usuario@exemplo.com",
  password: "senha123",
});

// Login com Google
await authClient.signIn.social({
  provider: "google",
});

// Logout
await authClient.signOut();
```

### Uso no Backend

```typescript
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const session = await auth.api.getSession({
  headers: await headers(),
});

if (!session?.user) {
  // Não autenticado
}
```

---

## ⚡ Server Actions

### Estrutura

Todas as Server Actions estão em `src/actions/` e seguem o padrão:

```
action-name/
  ├── index.ts      # Implementação da action
  └── schema.ts     # Schema Zod para validação
```

### Exemplo Completo

**schema.ts**:
```typescript
import { z } from "zod";

export const upsertDoctorSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1),
  specialty: z.string().min(1),
  appointmentPriceInCents: z.number().int().positive(),
  // ...
});
```

**index.ts**:
```typescript
"use server";

import { actionClient } from "@/lib/next-safe-action";
import { upsertDoctorSchema } from "./schema";

export const upsertDoctor = actionClient
  .schema(upsertDoctorSchema)
  .action(async ({ parsedInput }) => {
    // 1. Autenticação
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) throw new Error("Unauthorized");

    // 2. Validação de negócio
    if (!session.user.clinic?.id) throw new Error("Clinic not found");

    // 3. Mutação no banco
    await db.insert(doctorsTable).values({ ... });

    // 4. Revalidação de cache
    revalidatePath("/doctors");
  });
```

### Uso no Frontend

```typescript
import { useAction } from "next-safe-action/hooks";
import { upsertDoctor } from "@/actions/upsert-doctor";

const { execute, status } = useAction(upsertDoctor);

const handleSubmit = (data) => {
  execute(data);
};
```

### Actions Disponíveis

- `upsertDoctor` - Criar/editar médico
- `deleteDoctor` - Deletar médico
- `upsertPatient` - Criar/editar paciente
- `deletePatient` - Deletar paciente
- `addAppointment` - Criar agendamento
- `deleteAppointment` - Deletar agendamento
- `getAvailableTimes` - Obter horários disponíveis
- `createClinic` - Criar clínica

---

## 🎨 Componentes e UI

### shadcn/ui

O projeto utiliza componentes do **shadcn/ui**, que são:

- Acessíveis (ARIA)
- Customizáveis (Tailwind)
- Type-safe (TypeScript)
- Baseados em Radix UI

### Componentes Principais

#### Form

Wrapper para React Hook Form + Zod + shadcn:

```typescript
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";

<Form {...form}>
  <FormField
    control={form.control}
    name="name"
    render={({ field }) => (
      <FormItem>
        <FormLabel>Nome</FormLabel>
        <FormControl>
          <Input {...field} />
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
</Form>
```

#### PageContainer

Container padrão para páginas:

```typescript
import { PageContainer, PageHeader, PageTitle, PageContent } from "@/components/ui/page-container";

<PageContainer>
  <PageHeader>
    <PageTitle>Título</PageTitle>
  </PageHeader>
  <PageContent>
    {/* Conteúdo */}
  </PageContent>
</PageContainer>
```

#### DataTable

Tabela com ordenação, filtros e paginação:

```typescript
import { DataTable } from "@/components/ui/data-table";

<DataTable
  columns={columns}
  data={data}
/>
```

### Estilização

- **Tailwind CSS 4** para estilização
- **CSS Variables** para temas
- **Responsive Design** mobile-first
- **Dark Mode** (preparado, não implementado)

---

## 🌐 API REST

O projeto também oferece uma **API REST** completa em `/api/v1/`.

### Documentação Completa

Consulte o arquivo [API.md](./API.md) para documentação detalhada da API REST.

### Endpoints Principais

- `POST /api/v1/auth/login` - Login
- `GET /api/v1/doctors` - Listar médicos
- `POST /api/v1/doctors` - Criar médico
- `GET /api/v1/patients` - Listar pacientes
- `POST /api/v1/patients` - Criar paciente
- `GET /api/v1/appointments` - Listar agendamentos
- `POST /api/v1/appointments` - Criar agendamento
- `GET /api/v1/appointments/available-times` - Horários disponíveis

### Autenticação

A API utiliza **Bearer Token**:

```
Authorization: Bearer {token}
```

### Formato de Resposta

**Sucesso**:
```json
{
  "success": true,
  "data": { ... }
}
```

**Erro**:
```json
{
  "success": false,
  "error": {
    "message": "Mensagem de erro",
    "code": "CODIGO_ERRO"
  }
}
```

---

## 📝 Padrões e Convenções

### Nomenclatura

- **Arquivos e pastas**: `kebab-case` (ex: `upsert-doctor-form.tsx`)
- **Componentes React**: `PascalCase` (ex: `DoctorCard`)
- **Funções e variáveis**: `camelCase` (ex: `getAvailableTimes`)
- **Constantes**: `UPPER_SNAKE_CASE` (ex: `MAX_APPOINTMENTS`)

### TypeScript

- **Strict mode** habilitado
- **Type safety** em todo o código
- **Alias de importação**: `@/*` aponta para `src/*`

### Estrutura de Componentes

Componentes específicos de uma página devem estar em `_components/` dentro da rota:

```
app/(protected)/doctors/
  ├── _components/
  │   ├── doctor-card.tsx
  │   └── upsert-doctor-form.tsx
  └── page.tsx
```

### Formulários

Sempre usar:
- **React Hook Form** para gerenciamento
- **Zod** para validação
- **Form** do shadcn/ui para estrutura
- **react-number-format** para máscaras

### Server Actions

- Sempre usar `next-safe-action`
- Sempre validar com Zod
- Sempre verificar autenticação
- Sempre revalidar cache após mutações

### Imports

- Ordenação automática com `simple-import-sort`
- Separar imports externos, internos e relativos
- Agrupar por tipo (React, Next.js, libs, componentes, etc.)

### Datas e Horários

- **dayjs** para manipulação de datas
- Horários em formato `HH:mm:ss` (ex: "08:00:00")
- Datas em formato ISO (ex: "2024-01-15T14:00:00.000Z")
- Conversões UTC/local quando necessário

### Valores Monetários

- Sempre armazenar em **centavos** (ex: R$ 150,00 = 15000 centavos)
- Usar `helpers/currency.ts` para formatação

---

## 📜 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento (porta 3000)

# Produção
npm run build        # Cria build de produção
npm run start        # Inicia servidor de produção

# Qualidade
npm run lint         # Executa ESLint

# Banco de dados
npx drizzle-kit push        # Aplica mudanças do schema ao banco
npx drizzle-kit generate    # Gera migrações SQL
npx drizzle-kit studio      # Abre Drizzle Studio (interface visual)
```

---

## 🚢 Deploy

### Variáveis de Ambiente

Certifique-se de configurar todas as variáveis de ambiente no ambiente de produção:

```env
DATABASE_URL=postgres://...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
NEXT_PUBLIC_APP_URL=https://seu-dominio.com
```

### Build de Produção

```bash
npm run build
npm run start
```

### Plataformas Recomendadas

- **Vercel** (recomendado para Next.js)
- **Railway**
- **Render**
- **AWS Amplify**

### Banco de Dados

Recomenda-se usar serviços gerenciados:
- **Supabase**
- **Neon**
- **Railway PostgreSQL**
- **AWS RDS**

---

## 🤝 Contribuindo

### Padrões de Código

1. **Siga as convenções** de nomenclatura e estrutura
2. **Use TypeScript** com tipos explícitos
3. **Valide formulários** com Zod
4. **Teste localmente** antes de commitar
5. **Formate o código** (Prettier faz isso automaticamente)

### Processo

1. Crie uma branch para sua feature
2. Faça commits descritivos
3. Abra um Pull Request
4. Aguarde revisão

### Checklist

Antes de fazer commit, verifique:

- [ ] Código formatado (Prettier)
- [ ] Sem erros de lint (ESLint)
- [ ] TypeScript sem erros
- [ ] Funcionalidade testada localmente
- [ ] Documentação atualizada (se necessário)

---

## 📚 Documentação Adicional

### Documentação do Projeto

- **[Guia de Desenvolvimento](./docs/DEVELOPMENT.md)** - Guia completo para desenvolvedores
- **[Arquitetura](./docs/ARCHITECTURE.md)** - Documentação arquitetural e decisões técnicas
- **[API REST](./API.md)** - Documentação completa da API REST

### Documentação das Tecnologias

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Drizzle ORM Documentation](https://orm.drizzle.team/docs/overview)
- [BetterAuth Documentation](https://www.better-auth.com/docs)
- [next-safe-action Documentation](https://next-safe-action.dev)

### Links Úteis

- [Zod Documentation](https://zod.dev)
- [React Hook Form Documentation](https://react-hook-form.com)
- [TanStack Query Documentation](https://tanstack.com/query/latest)

---

## 📄 Licença

Este projeto é privado e proprietário.

---

## 👥 Suporte

Para dúvidas ou problemas:

1. Verifique a documentação
2. Consulte os exemplos no código
3. Abra uma issue no repositório

---

**Desenvolvido com ❤️ usando tecnologias modernas**
