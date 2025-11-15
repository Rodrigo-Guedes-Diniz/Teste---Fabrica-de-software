# Doutor Agenda - Documentação Completa

## 📖 O que é o Projeto?

O **Doutor Agenda** é um sistema completo de agendamento e gestão para clínicas médicas. É uma aplicação web moderna que permite gerenciar médicos, pacientes e agendamentos de forma eficiente e intuitiva.

---

## 🎯 O que o Projeto Faz?

O sistema oferece as seguintes funcionalidades principais:

### 1. **Gestão de Clínicas**
- Criação e configuração de clínicas
- Vinculação de usuários a clínicas
- Onboarding para novos usuários

### 2. **Gestão de Médicos**
- Cadastro completo de médicos com especialidades
- Definição de horários de disponibilidade (dias da semana e horários)
- Configuração de preços de consulta
- Upload de fotos de perfil
- Visualização em cards ou lista

### 3. **Gestão de Pacientes**
- Cadastro de pacientes com informações completas
- Dados de contato (e-mail e telefone)
- Histórico de agendamentos

### 4. **Sistema de Agendamentos**
- Criação de agendamentos com verificação automática de disponibilidade
- Seleção de médico, paciente, data e horário
- Visualização de horários disponíveis por médico
- Cancelamento de agendamentos
- Listagem com filtros e ordenação

### 5. **Dashboard Analítico**
- Estatísticas gerais (receita, agendamentos, pacientes, médicos)
- Gráficos de agendamentos e receita por período
- Ranking dos médicos mais procurados
- Top especialidades
- Agendamentos do dia
- Filtros por período

### 6. **Autenticação Segura**
- Login com e-mail e senha
- Login com Google OAuth
- Sessões persistentes
- Proteção de rotas

---

## 🔧 Qual Problema Ele Resolve?

### Problemas Resolvidos:

1. **Desorganização de Agendamentos**
   - Antes: Agendamentos em planilhas, papel ou sistemas desatualizados
   - Agora: Sistema centralizado e organizado com verificação automática de disponibilidade

2. **Falta de Visibilidade**
   - Antes: Dificuldade em visualizar estatísticas e relatórios
   - Agora: Dashboard completo com gráficos e métricas em tempo real

3. **Gestão Manual de Horários**
   - Antes: Verificação manual de disponibilidade, risco de conflitos
   - Agora: Sistema automático que previne conflitos e mostra apenas horários disponíveis

4. **Falta de Integração**
   - Antes: Sistemas separados para médicos, pacientes e agendamentos
   - Agora: Tudo integrado em uma única plataforma

5. **Dificuldade de Acesso**
   - Antes: Sistemas desktop ou complicados
   - Agora: Aplicação web moderna, acessível de qualquer lugar

---

## 🛠 Tecnologias Utilizadas e Por Quê

### **Next.js 15** (Framework React)
**Por quê?**
- **App Router**: Roteamento moderno e intuitivo
- **Server Components**: Melhor performance (menos JavaScript no cliente)
- **Server Actions**: Mutações de dados type-safe sem precisar criar APIs REST
- **Streaming**: Renderização progressiva para melhor experiência
- **Otimizações Built-in**: Image optimization, font optimization, etc.
- **SEO**: Melhor indexação por motores de busca

### **TypeScript** (Linguagem)
**Por quê?**
- **Type Safety**: Previne erros em tempo de desenvolvimento
- **Autocomplete**: Melhor experiência de desenvolvimento
- **Refatoração Segura**: Facilita mudanças no código
- **Documentação Implícita**: Tipos servem como documentação

### **React 19** (Biblioteca UI)
**Por quê?**
- **Componentização**: Código reutilizável e modular
- **Virtual DOM**: Performance otimizada
- **Ecossistema**: Grande comunidade e bibliotecas
- **Hooks**: Gerenciamento de estado moderno

### **PostgreSQL** (Banco de Dados)
**Por quê?**
- **Confiabilidade**: Banco de dados robusto e testado
- **ACID**: Garantia de consistência dos dados
- **Relacional**: Perfeito para dados estruturados (clínicas, médicos, pacientes, agendamentos)
- **Performance**: Excelente para queries complexas
- **Open Source**: Sem custos de licenciamento

### **Drizzle ORM** (ORM)
**Por quê?**
- **Type Safety**: Queries type-safe com TypeScript
- **Performance**: Gera SQL otimizado
- **Flexibilidade**: Permite SQL raw quando necessário
- **Developer Experience**: Autocomplete e type checking
- **Migrações**: Ferramentas para gerenciar mudanças no schema

### **BetterAuth** (Autenticação)
**Por quê?**
- **Moderno**: Biblioteca atual e bem mantida
- **Flexível**: Suporta múltiplos providers (e-mail/senha, Google, etc.)
- **Type Safe**: TypeScript nativo
- **Drizzle Adapter**: Integração perfeita com Drizzle
- **Sessões Customizadas**: Permite enriquecer sessão com dados da clínica

### **Tailwind CSS 4** (Estilização)
**Por quê?**
- **Utility-First**: Estilização rápida e consistente
- **Responsivo**: Fácil criar designs responsivos
- **Performance**: CSS otimizado e purgado automaticamente
- **Customizável**: Fácil criar temas e variáveis

### **shadcn/ui** (Componentes UI)
**Por quê?**
- **Acessível**: Componentes seguem padrões ARIA
- **Customizável**: Baseado em Tailwind, fácil de personalizar
- **Type Safe**: TypeScript nativo
- **Copy & Paste**: Não é uma dependência, você copia o código

### **React Hook Form + Zod** (Formulários)
**Por quê?**
- **Performance**: Menos re-renders
- **Validação**: Zod valida no client e server
- **Type Safety**: Schemas Zod geram tipos TypeScript
- **Developer Experience**: API simples e intuitiva

### **next-safe-action** (Server Actions)
**Por quê?**
- **Type Safety**: End-to-end type safety
- **Validação Automática**: Integração com Zod
- **Error Handling**: Tratamento de erros padronizado
- **Developer Experience**: API simples

### **TanStack Query** (Estado Remoto)
**Por quê?**
- **Cache Inteligente**: Cache automático de dados
- **Sincronização**: Sincroniza dados entre componentes
- **Loading States**: Estados de loading automáticos
- **Optimistic Updates**: Atualizações otimistas

---

## 📁 Estrutura de Pastas

```
doutor-agenda/
├── src/                          # Código fonte
│   ├── actions/                  # Server Actions (mutações de dados)
│   │   ├── add-appointment/      # Criar agendamento
│   │   ├── create-clinic/        # Criar clínica
│   │   ├── delete-appointment/   # Deletar agendamento
│   │   ├── delete-doctor/        # Deletar médico
│   │   ├── delete-patient/       # Deletar paciente
│   │   ├── get-available-times/  # Buscar horários disponíveis
│   │   ├── upsert-doctor/        # Criar/editar médico
│   │   └── upsert-patient/       # Criar/editar paciente
│   │
│   ├── app/                      # App Router (rotas do Next.js)
│   │   ├── (protected)/          # Rotas protegidas (requer login)
│   │   │   ├── _components/      # Componentes compartilhados
│   │   │   ├── appointments/     # Página de agendamentos
│   │   │   ├── clinic-form/      # Formulário de criação de clínica
│   │   │   ├── dashboard/        # Dashboard principal
│   │   │   ├── doctors/          # Página de médicos
│   │   │   ├── patients/         # Página de pacientes
│   │   │   └── layout.tsx        # Layout da área protegida
│   │   │
│   │   ├── api/                  # Rotas API REST
│   │   │   ├── auth/             # Rotas de autenticação (BetterAuth)
│   │   │   └── v1/               # API REST v1
│   │   │       ├── appointments/ # Endpoints de agendamentos
│   │   │       ├── doctors/      # Endpoints de médicos
│   │   │       └── patients/     # Endpoints de pacientes
│   │   │
│   │   ├── authentication/       # Páginas de login e cadastro
│   │   ├── layout.tsx            # Layout raiz
│   │   ├── page.tsx              # Página inicial
│   │   └── globals.css           # Estilos globais
│   │
│   ├── components/               # Componentes React
│   │   └── ui/                   # Componentes UI (shadcn/ui)
│   │       ├── button.tsx        # Botão
│   │       ├── card.tsx          # Card
│   │       ├── dialog.tsx        # Modal
│   │       ├── form.tsx          # Formulário (RHF + shadcn)
│   │       ├── input.tsx         # Input
│   │       ├── page-container.tsx # Container de páginas
│   │       ├── table.tsx         # Tabela
│   │       └── ...               # Outros componentes
│   │
│   ├── data/                     # Funções de acesso a dados
│   │   └── get-dashboard.ts      # Dados do dashboard
│   │
│   ├── db/                       # Banco de dados
│   │   ├── index.ts              # Cliente Drizzle
│   │   └── schema.ts             # Schema (tabelas e relações)
│   │
│   ├── helpers/                  # Funções auxiliares
│   │   ├── currency.ts           # Formatação de moeda
│   │   └── time.ts               # Geração de horários
│   │
│   ├── hooks/                    # React Hooks customizados
│   │   └── use-mobile.ts         # Detecção de dispositivo móvel
│   │
│   ├── lib/                      # Bibliotecas e configurações
│   │   ├── auth.ts               # Configuração BetterAuth
│   │   ├── auth-client.ts        # Cliente BetterAuth (frontend)
│   │   ├── next-safe-action.ts   # Cliente de Server Actions
│   │   └── utils.ts              # Utilitários (cn, etc.)
│   │
│   └── providers/                # Providers React
│       └── react-query.tsx       # Provider do TanStack Query
│
├── public/                       # Arquivos estáticos (imagens, etc.)
├── docs/                         # Documentação adicional
├── drizzle.config.ts             # Configuração do Drizzle
├── next.config.ts                # Configuração do Next.js
├── package.json                  # Dependências e scripts
├── tsconfig.json                 # Configuração TypeScript
└── README.md                     # Documentação principal
```

---

## 🏗 Estrutura do Projeto

### Arquitetura em Camadas

O projeto segue uma arquitetura em camadas bem definida:

```
┌─────────────────────────────────────┐
│    Presentation Layer (Frontend)    │
│  React Components, Pages, UI        │
└─────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────┐
│    Application Layer (Backend)      │
│  Server Actions, API Routes         │
└─────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────┐
│    Domain Layer (Lógica)            │
│  Validações, Regras de Negócio      │
└─────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────┐
│    Data Layer (Banco de Dados)      │
│  Drizzle ORM, PostgreSQL            │
└─────────────────────────────────────┘
```

### Fluxo de Dados

#### 1. **Criação de Dados (Create)**
```
Usuário preenche formulário
    ↓
Validação no cliente (Zod)
    ↓
Server Action (validação no servidor)
    ↓
Inserção no banco de dados
    ↓
Revalidação de cache
    ↓
Interface atualiza automaticamente
```

#### 2. **Leitura de Dados (Read)**
```
Usuário acessa página
    ↓
Server Component busca dados
    ↓
Query no banco de dados (Drizzle)
    ↓
Renderização no servidor
    ↓
HTML enviado ao cliente
```

#### 3. **Autenticação**
```
Usuário faz login
    ↓
BetterAuth valida credenciais
    ↓
Sessão criada no banco
    ↓
Plugin enriquece sessão com dados da clínica
    ↓
Usuário acessa área protegida
```

### Modelo de Dados

#### Entidades Principais:

1. **Users (Usuários)**
   - Dados de autenticação
   - Vinculados a clínicas

2. **Clinics (Clínicas)**
   - Nome da clínica
   - Relacionamento com usuários, médicos, pacientes e agendamentos

3. **Doctors (Médicos)**
   - Nome, especialidade, foto
   - Horários de disponibilidade (dias da semana e horários)
   - Preço de consulta
   - Vinculado a uma clínica

4. **Patients (Pacientes)**
   - Nome, e-mail, telefone, sexo
   - Vinculado a uma clínica

5. **Appointments (Agendamentos)**
   - Data e horário
   - Vinculado a clínica, médico e paciente
   - Preço da consulta

### Relacionamentos:

- **Clínicas ↔ Usuários**: Muitos-para-muitos (um usuário pode ter múltiplas clínicas)
- **Clínicas → Médicos**: Um-para-muitos (uma clínica tem vários médicos)
- **Clínicas → Pacientes**: Um-para-muitos (uma clínica tem vários pacientes)
- **Clínicas → Agendamentos**: Um-para-muitos (uma clínica tem vários agendamentos)
- **Médicos → Agendamentos**: Um-para-muitos (um médico tem vários agendamentos)
- **Pacientes → Agendamentos**: Um-para-muitos (um paciente tem vários agendamentos)

---

## 💻 Como Rodar no PC

### Pré-requisitos

Antes de começar, você precisa ter instalado:

1. **Node.js** (versão 18.18 ou superior, recomendado 20+)
   - Download: https://nodejs.org/
   - Verificar instalação: `node --version`

2. **PostgreSQL** (versão 14 ou superior)
   - Download: https://www.postgresql.org/download/
   - Verificar instalação: `psql --version`

3. **Git** (opcional, mas recomendado)
   - Download: https://git-scm.com/

### Passo a Passo

#### 1. **Clone o Repositório** (se aplicável)

```bash
git clone <url-do-repositorio>
cd doutor-agenda
```

Ou, se você já tem o código, navegue até a pasta do projeto:

```bash
cd doutor-agenda
```

#### 2. **Instale as Dependências**

```bash
npm install
```

Este comando irá instalar todas as dependências listadas no `package.json`.

#### 3. **Configure o Banco de Dados PostgreSQL**

**3.1. Crie o banco de dados:**

```bash
# No terminal (Windows)
createdb doutor_agenda

# Ou usando psql
psql -U postgres
CREATE DATABASE doutor_agenda;
\q
```

**3.2. Anote as informações de conexão:**
- Host: geralmente `localhost`
- Porta: geralmente `5432`
- Usuário: seu usuário PostgreSQL (geralmente `postgres`)
- Senha: sua senha PostgreSQL
- Database: `doutor_agenda`

#### 4. **Configure as Variáveis de Ambiente**

Crie um arquivo `.env` na raiz do projeto (mesmo nível do `package.json`):

```env
# Banco de dados
DATABASE_URL=postgres://usuario:senha@localhost:5432/doutor_agenda

# Autenticação Google (opcional, mas recomendado)
GOOGLE_CLIENT_ID=seu_google_client_id_aqui
GOOGLE_CLIENT_SECRET=seu_google_client_secret_aqui

# URL da aplicação
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Exemplo de DATABASE_URL:**
```
DATABASE_URL=postgres://postgres:minhasenha123@localhost:5432/doutor_agenda
```

**Como obter credenciais do Google OAuth (opcional):**

1. Acesse: https://console.cloud.google.com/
2. Crie um novo projeto ou selecione um existente
3. Ative a API "Google+ API"
4. Vá em "Credenciais" → "Criar credenciais" → "ID do cliente OAuth 2.0"
5. Configure:
   - Tipo: Aplicativo da Web
   - URLs de redirecionamento autorizadas: `http://localhost:3000/api/auth/callback/google`
6. Copie o Client ID e Client Secret para o `.env`

**Nota:** Se você não configurar o Google OAuth, ainda poderá usar o sistema com login por e-mail/senha.

#### 5. **Execute as Migrações do Banco de Dados**

Este comando criará todas as tabelas necessárias no banco de dados:

```bash
npx drizzle-kit push
```

Você deve ver uma mensagem de sucesso indicando que as tabelas foram criadas.

#### 6. **Inicie o Servidor de Desenvolvimento**

```bash
npm run dev
```

Você deve ver uma mensagem como:

```
▲ Next.js 15.3.2
- Local:        http://localhost:3000
- Ready in 2.3s
```

#### 7. **Acesse a Aplicação**

Abra seu navegador e acesse:

```
http://localhost:3000
```

### Primeiro Uso

1. **Crie uma conta:**
   - Clique em "Cadastrar" ou "Sign Up"
   - Preencha nome, e-mail e senha
   - Ou use "Entrar com Google" (se configurado)

2. **Crie sua clínica:**
   - Após o cadastro, você será redirecionado para criar uma clínica
   - Preencha o nome da clínica
   - Clique em "Criar Clínica"

3. **Comece a usar:**
   - Você será redirecionado para o Dashboard
   - Adicione médicos, pacientes e agendamentos

### Comandos Úteis

```bash
# Desenvolvimento
npm run dev              # Inicia servidor de desenvolvimento

# Produção
npm run build            # Cria build de produção
npm run start            # Inicia servidor de produção

# Qualidade
npm run lint             # Verifica erros de código

# Banco de dados
npx drizzle-kit push     # Aplica mudanças do schema ao banco
npx drizzle-kit studio   # Abre interface visual do banco (Drizzle Studio)
```

### Solução de Problemas

#### Erro: "Cannot find module"
```bash
# Solução: Reinstale as dependências
rm -rf node_modules package-lock.json
npm install
```

#### Erro: "Database connection failed"
- Verifique se o PostgreSQL está rodando
- Verifique se o `DATABASE_URL` está correto no `.env`
- Teste a conexão: `psql $DATABASE_URL`

#### Erro: "Port 3000 is already in use"
```bash
# Solução: Use outra porta
npm run dev -- -p 3001
```

#### Erro: "Table does not exist"
```bash
# Solução: Execute as migrações novamente
npx drizzle-kit push
```

### Visualizar o Banco de Dados

Para visualizar o banco de dados de forma gráfica:

```bash
npx drizzle-kit studio
```

Isso abrirá uma interface web em `http://localhost:4983` onde você pode ver e editar os dados.

---

## 📚 Próximos Passos

Após rodar o projeto:

1. **Explore o Dashboard**: Veja as estatísticas e gráficos
2. **Adicione Médicos**: Configure médicos com horários de disponibilidade
3. **Cadastre Pacientes**: Adicione pacientes à sua clínica
4. **Crie Agendamentos**: Faça agendamentos e veja a verificação de disponibilidade
5. **Explore a API**: Consulte o arquivo `API.md` para usar a API REST

---

## 🧪 Testes

O projeto inclui suporte completo para testes automatizados. Para configurar e executar testes:

1. **Instale as dependências de teste**: Veja `INSTALL_TESTING.md`
2. **Leia o guia completo**: Consulte `docs/TESTING.md`
3. **Execute os testes**: `npm test`

### Comandos de Teste

```bash
npm test              # Executa todos os testes
npm run test:watch    # Modo watch (re-executa ao salvar)
npm run test:coverage # Gera relatório de cobertura
npm run test:ci       # Para CI/CD
```

---

## 🆘 Precisa de Ajuda?

- **Documentação Adicional**: Consulte a pasta `docs/` para mais detalhes
- **API REST**: Veja `API.md` para documentação da API
- **Testes**: Consulte `docs/TESTING.md` para guia completo de testes
- **Problemas**: Verifique a seção "Solução de Problemas" acima

---

**Desenvolvido com tecnologias modernas e melhores práticas de desenvolvimento web.**

