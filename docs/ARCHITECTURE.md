# Arquitetura do Projeto

Este documento descreve as decisões arquiteturais, padrões de design e estrutura técnica do projeto Doutor Agenda.

## 📋 Índice

- [Visão Geral da Arquitetura](#visão-geral-da-arquitetura)
- [Decisões Técnicas](#decisões-técnicas)
- [Padrões de Design](#padrões-de-design)
- [Fluxo de Dados](#fluxo-de-dados)
- [Segurança](#segurança)
- [Performance](#performance)
- [Escalabilidade](#escalabilidade)

---

## 🏗 Visão Geral da Arquitetura

### Arquitetura em Camadas

O projeto segue uma arquitetura em camadas bem definida:

```
┌─────────────────────────────────────┐
│         Presentation Layer          │
│  (React Components, Pages, UI)      │
└─────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────┐
│         Application Layer           │
│  (Server Actions, API Routes)       │
└─────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────┐
│         Domain Layer                │
│  (Business Logic, Validations)      │
└─────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────┐
│         Data Layer                  │
│  (Drizzle ORM, PostgreSQL)          │
└─────────────────────────────────────┘
```

### Stack Tecnológica

- **Frontend**: Next.js 15 (App Router) + React 19 + TypeScript
- **Backend**: Next.js Server Actions + API Routes
- **Banco de Dados**: PostgreSQL + Drizzle ORM
- **Autenticação**: BetterAuth
- **Estado**: TanStack Query (client-side) + Server State (server-side)

---

## 🎯 Decisões Técnicas

### Por que Next.js 15?

- **App Router**: Roteamento moderno e intuitivo
- **Server Components**: Melhor performance e SEO
- **Server Actions**: Mutações de dados type-safe
- **Streaming**: Renderização progressiva
- **Built-in Optimizations**: Image optimization, font optimization, etc.

### Por que Drizzle ORM?

- **Type Safety**: TypeScript-first, type-safe queries
- **Performance**: Queries SQL otimizadas
- **Flexibilidade**: SQL raw quando necessário
- **Developer Experience**: Autocomplete e type checking

### Por que BetterAuth?

- **Modern**: Biblioteca moderna e bem mantida
- **Flexível**: Suporta múltiplos providers
- **Type Safe**: TypeScript nativo
- **Drizzle Adapter**: Integração perfeita com Drizzle

### Por que next-safe-action?

- **Type Safety**: End-to-end type safety
- **Validação**: Integração com Zod
- **Error Handling**: Tratamento de erros padronizado
- **Developer Experience**: API simples e intuitiva

### Por que TanStack Query?

- **Server State**: Gerenciamento eficiente de estado remoto
- **Caching**: Cache inteligente e invalidação
- **Optimistic Updates**: Atualizações otimistas
- **DevTools**: Ferramentas de debugging

---

## 🎨 Padrões de Design

### Server Actions Pattern

Todas as mutações seguem o padrão de Server Actions:

```typescript
// 1. Schema de validação
const schema = z.object({ ... });

// 2. Action com validação e autenticação
export const action = actionClient
  .schema(schema)
  .action(async ({ parsedInput }) => {
    // Autenticação
    // Validação de negócio
    // Mutação
    // Revalidação
  });
```

**Benefícios**:
- Type safety end-to-end
- Validação automática
- Tratamento de erros padronizado
- Revalidação automática

### Component Composition

Componentes são compostos de forma modular:

```typescript
// Componente base
<PageContainer>
  <PageHeader>
    <PageTitle>Título</PageTitle>
  </PageHeader>
  <PageContent>
    {/* Conteúdo específico */}
  </PageContent>
</PageContainer>
```

**Benefícios**:
- Reutilização
- Consistência
- Manutenibilidade

### Form Pattern

Formulários seguem um padrão consistente:

```typescript
// 1. Schema Zod
const schema = z.object({ ... });

// 2. Form com RHF + Zod
const form = useForm({
  resolver: zodResolver(schema),
});

// 3. Action com useAction
const { execute } = useAction(action);

// 4. Estrutura com shadcn/ui Form
<Form {...form}>
  <FormField ... />
</Form>
```

**Benefícios**:
- Validação consistente
- Type safety
- UX melhorada (feedback visual)

### Data Fetching Pattern

Dados são buscados de forma otimizada:

```typescript
// Server Component (padrão)
async function Page() {
  const data = await getData();
  return <Component data={data} />;
}

// Client Component (quando necessário)
"use client";
function Component() {
  const { data } = useQuery({
    queryKey: ["key"],
    queryFn: fetchData,
  });
}
```

**Benefícios**:
- Performance otimizada
- Cache inteligente
- Loading states automáticos

---

## 🔄 Fluxo de Dados

### Fluxo de Criação (Create)

```
User Input → Form Validation (Zod) → Server Action → 
Database → Revalidation → UI Update
```

1. **User Input**: Usuário preenche formulário
2. **Form Validation**: Zod valida no client
3. **Server Action**: Valida novamente no server
4. **Database**: Insere/atualiza dados
5. **Revalidation**: Invalida cache do Next.js
6. **UI Update**: Interface atualiza automaticamente

### Fluxo de Leitura (Read)

```
Page Request → Server Component → Database Query → 
Render → Stream to Client
```

1. **Page Request**: Usuário acessa página
2. **Server Component**: Componente busca dados
3. **Database Query**: Drizzle executa query
4. **Render**: Next.js renderiza HTML
5. **Stream**: HTML é enviado ao cliente

### Fluxo de Autenticação

```
Login Request → BetterAuth → Database (Session) → 
Custom Session Plugin → Enriched Session → 
Protected Route Access
```

1. **Login Request**: Usuário faz login
2. **BetterAuth**: Valida credenciais
3. **Database**: Cria sessão
4. **Custom Session Plugin**: Enriquece com dados da clínica
5. **Protected Route**: Verifica sessão antes de acessar

---

## 🔒 Segurança

### Autenticação

- **BetterAuth**: Biblioteca segura e testada
- **Sessions**: Armazenadas no banco de dados
- **CSRF Protection**: Proteção contra CSRF
- **Password Hashing**: Senhas são hasheadas

### Autorização

- **Route Protection**: Middleware verifica autenticação
- **Resource Ownership**: Usuários só acessam recursos da sua clínica
- **Server Actions**: Validação de autenticação em todas as actions

### Validação

- **Client-side**: Zod valida no formulário
- **Server-side**: Zod valida novamente na Server Action
- **Database**: Constraints do PostgreSQL

### SQL Injection

- **Drizzle ORM**: Previne SQL injection através de prepared statements
- **Type Safety**: TypeScript previne erros de tipo

### XSS

- **React**: Escapa automaticamente valores
- **Sanitization**: Dados são sanitizados antes de exibir

---

## ⚡ Performance

### Server Components

- **Zero JavaScript**: Menos JavaScript no cliente
- **Streaming**: Renderização progressiva
- **Caching**: Cache inteligente do Next.js

### Image Optimization

- **Next.js Image**: Otimização automática de imagens
- **Lazy Loading**: Carregamento sob demanda

### Database Queries

- **Indexes**: Índices em campos frequentemente consultados
- **Eager Loading**: Carrega relações quando necessário
- **Query Optimization**: Queries otimizadas com Drizzle

### Caching

- **Next.js Cache**: Cache de páginas e dados
- **TanStack Query**: Cache de estado remoto
- **Revalidation**: Invalidação inteligente de cache

### Code Splitting

- **Automatic**: Next.js faz code splitting automaticamente
- **Dynamic Imports**: Imports dinâmicos quando necessário

---

## 📈 Escalabilidade

### Horizontal Scaling

- **Stateless**: Aplicação é stateless (sessões no banco)
- **Load Balancing**: Pode ser escalado horizontalmente
- **Database**: PostgreSQL pode ser escalado (read replicas)

### Vertical Scaling

- **Server Components**: Reduz carga no servidor
- **Caching**: Reduz queries ao banco
- **Optimizations**: Otimizações de performance

### Database Scaling

- **Indexes**: Índices para queries rápidas
- **Partitioning**: Possibilidade de particionar tabelas grandes
- **Read Replicas**: Replicas de leitura para distribuir carga

### Future Considerations

- **Redis**: Cache distribuído
- **CDN**: Distribuição de assets estáticos
- **Database Sharding**: Sharding para múltiplas clínicas
- **Microservices**: Separação em microserviços se necessário

---

## 🧩 Estrutura de Módulos

### Módulo de Autenticação

```
lib/
  ├── auth.ts           # Configuração BetterAuth
  └── auth-client.ts    # Cliente frontend
```

### Módulo de Banco de Dados

```
db/
  ├── index.ts          # Cliente Drizzle
  └── schema.ts         # Schema e relações
```

### Módulo de Actions

```
actions/
  └── action-name/
      ├── index.ts      # Implementação
      └── schema.ts     # Validação
```

### Módulo de UI

```
components/
  └── ui/               # Componentes shadcn/ui
```

---

## 🔮 Futuras Melhorias

### Curto Prazo

- [ ] Testes automatizados (Jest + React Testing Library)
- [ ] Error boundaries
- [ ] Loading states melhorados
- [ ] Otimizações de performance

### Médio Prazo

- [ ] Notificações em tempo real (WebSockets)
- [ ] Exportação de relatórios (PDF)
- [ ] Integração com calendários externos
- [ ] App mobile (React Native)

### Longo Prazo

- [ ] Multi-tenancy avançado
- [ ] Analytics avançado
- [ ] IA para sugestões de horários
- [ ] Integração com sistemas de pagamento

---

## 📚 Referências

- [Next.js Architecture](https://nextjs.org/docs)
- [React Server Components](https://react.dev/blog/2023/03/22/react-labs-what-we-have-been-working-on-march-2023#react-server-components)
- [Drizzle ORM Best Practices](https://orm.drizzle.team/docs/overview)
- [BetterAuth Architecture](https://www.better-auth.com/docs)

---

**Última atualização**: 2024

