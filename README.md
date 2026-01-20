# Onboarding API

API RESTful desenvolvida para gerenciamento de onboarding de usuários, construída com arquitetura modular e seguindo boas práticas de desenvolvimento.

## 🚀 Tecnologias

- **[Bun](https://bun.sh)** - Runtime JavaScript/TypeScript de alta performance
- **[Elysia](https://elysiajs.com)** - Framework web TypeScript-first, rápido e leve
- **[Drizzle ORM](https://orm.drizzle.team)** - ORM TypeScript com type-safety
- **[PostgreSQL](https://www.postgresql.org)** - Banco de dados relacional
- **[TypeScript](https://www.typescriptlang.org)** - Superset JavaScript com tipagem estática
- **[Docker](https://www.docker.com)** - Containerização e orquestração de serviços

### Plugins e Bibliotecas

- `@elysiajs/openapi` - Documentação automática da API (OpenAPI/Swagger)
- `@elysiajs/cors` - Configuração de CORS
- `drizzle-kit` - Ferramentas CLI para migrations e gerenciamento de schema
- `drizzle-typebox` - Integração entre Drizzle e TypeBox para validação
- `pg` - Cliente PostgreSQL para Node.js/Bun
- `uuid` - Geração de identificadores únicos

## 📐 Arquitetura

A API segue uma arquitetura modular baseada em **camadas**, onde cada módulo representa uma feature/domínio da aplicação. A separação de responsabilidades é clara e bem definida:

### Camadas de um Módulo

Cada módulo contém 4 arquivos principais:

1. **`model.ts`** - Define os modelos de dados e DTOs (Data Transfer Objects)
   - `schema`: Replica do schema do banco de dados
   - DTOs: Tipos para criação, atualização e validação de dados

2. **`repository.ts`** - Camada de acesso a dados
   - Interage diretamente com o banco de dados
   - Implementa operações CRUD
   - Abstrai queries e operações de persistência

3. **`service.ts`** - Camada de lógica de negócio
   - Contém regras de negócio e validações
   - Orquestra chamadas ao repository
   - Trata erros de negócio

4. **`index.ts`** - Camada de apresentação (Controller/Router)
   - Define rotas HTTP
   - Validação de entrada (body, params, query)
   - Instancia o Elysia com prefixo de rota
   - Handler HTTP que chama os services

### Fluxo de Dados

```
Request → index.ts (Controller) → service.ts (Business Logic) → repository.ts (Data Access) → Database
                                                                                                    ↓
Response ← index.ts (Controller) ← service.ts (Business Logic) ← repository.ts (Data Access) ← Database
```

## 📁 Estrutura do Projeto

```
onboarding-api/
├── src/
│   ├── db/
│   │   ├── client.ts          # Cliente Drizzle configurado
│   │   ├── schema.ts          # Schemas do banco de dados
│   │   └── migrations/        # Migrations SQL
│   ├── modules/               # Módulos da aplicação
│   │   └── users/            # Módulo de usuários (exemplo)
│   │       ├── index.ts      # Rotas e handlers HTTP
│   │       ├── model.ts      # Modelos e DTOs
│   │       ├── repository.ts # Acesso a dados
│   │       └── service.ts    # Lógica de negócio
│   ├── shared/               # Código compartilhado
│   │   ├── appError.ts       # Classe de erro customizada
│   │   └── index.ts         # Utilitários compartilhados
│   └── index.ts              # Entry point da aplicação
├── drizzle/                  # Migrations geradas pelo Drizzle
├── docker-compose.yml        # Configuração Docker
├── drizzle.config.ts         # Configuração do Drizzle ORM
├── package.json              # Dependências e scripts
└── tsconfig.json            # Configuração TypeScript
```

## 🛠️ Pré-requisitos

- [Bun](https://bun.sh) (versão mais recente)
- [Docker](https://www.docker.com) e Docker Compose
- PostgreSQL 16 (ou usar via Docker)

## ⚙️ Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd onboarding-api
```

2. Instale as dependências:
```bash
bun install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:
```env
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=onboarding_db
```

4. Inicie os serviços com Docker Compose:
```bash
docker-compose up -d
```

Isso irá iniciar:
- PostgreSQL na porta `5432`
- pgAdmin na porta `5050`

## 🚀 Executando a Aplicação

### Modo Desenvolvimento

```bash
bun run dev
```

A API estará disponível em `http://localhost:3000`

### Documentação da API

Com o plugin OpenAPI habilitado, a documentação interativa está disponível em:
- Swagger UI: `http://localhost:3000/swagger`

## 📝 Migrations

### Criando uma Migration

1. Atualize o schema em `/src/db/schema.ts`
2. Crie a migration manualmente em `/src/db/migrations` (opcional)
3. Execute o comando para atualizar o banco de dados:

```bash
bunx drizzle-kit push
```

Este comando irá:
- Gerar as migrations necessárias
- Aplicar as mudanças no banco de dados
- Sincronizar o schema com o banco

### Gerando Migrations SQL

Para gerar arquivos SQL de migration:

```bash
bunx drizzle-kit generate
```

## 🏗️ Padrões de Desenvolvimento

### Criando um Novo Módulo

Para criar um novo módulo (ex: `products`):

1. Crie a pasta em `src/modules/products/`
2. Crie os 4 arquivos base:
   - `model.ts` - Defina schemas e DTOs
   - `repository.ts` - Implemente acesso a dados
   - `service.ts` - Implemente lógica de negócio
   - `index.ts` - Defina rotas HTTP

3. Adicione o schema no banco em `src/db/schema.ts`
4. Registre o módulo em `src/index.ts`:
```typescript
import { products } from './modules/products'
// ...
.use(products)
```

### Tratamento de Erros

A aplicação utiliza uma classe customizada `AppError` para erros de negócio:

```typescript
throw new AppError('Mensagem de erro', 404, 'ERROR_CODE')
```

Erros são capturados globalmente e retornam uma resposta padronizada:
```json
{
  "error": "AppError",
  "message": "Mensagem de erro",
  "code": "ERROR_CODE"
}
```

### Validação de Dados

A validação é feita usando TypeBox integrado com Elysia:

```typescript
.post('/', ({ body }) => Service.create(body), {
  body: Model.createBody, // Validação automática
})
```

## 🔧 Configuração TypeScript

O projeto utiliza path aliases para imports mais limpos:

```typescript
import { something } from '@/shared'
// Equivale a: import { something } from './src/shared'
```

Configurado em `tsconfig.json`:
```json
{
  "paths": {
    "@/*": ["src/*"]
  }
}
```

## 📦 Scripts Disponíveis

- `bun run dev` - Inicia o servidor em modo desenvolvimento com watch
- `bunx drizzle-kit push` - Aplica mudanças do schema no banco de dados
- `bunx drizzle-kit generate` - Gera arquivos de migration SQL

## 🐳 Docker

### Serviços Disponíveis

- **PostgreSQL**: Banco de dados principal
  - Porta: `5432`
  - Container: `onboarding-postgres`

- **pgAdmin**: Interface web para gerenciamento do PostgreSQL
  - Porta: `5050`
  - Container: `onboarding-pgadmin`

### Comandos Úteis

```bash
# Iniciar serviços
docker-compose up -d

# Parar serviços
docker-compose down

# Ver logs
docker-compose logs -f

# Recriar serviços
docker-compose up -d --force-recreate
```

## 📚 Recursos Adicionais

- [Documentação Elysia](https://elysiajs.com)
- [Documentação Drizzle ORM](https://orm.drizzle.team)
- [Documentação Bun](https://bun.sh/docs)
