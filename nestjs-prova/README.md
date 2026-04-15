# CMP2305 - Prova N1 - API RESTful com NestJS

API RESTful para gerenciar **Usuários**, **Perfis** e **Endereços**, utilizando NestJS + Prisma (SQLite) + Swagger.

---

## ✅ Pré-requisitos

- Node.js **v18+** instalado → https://nodejs.org
- npm (já vem com o Node.js)

Verifique com:
```bash
node -v
npm -v
```

---

## 🚀 Como rodar o projeto (passo a passo)

### 1. Instale as dependências

```bash
npm install
```

### 2. Configure o banco de dados

O projeto usa **SQLite** (não precisa instalar nada extra). O arquivo `.env` já está configurado:

```
DATABASE_URL="file:./dev.db"
```

### 3. Gere o cliente Prisma e rode as migrações

```bash
npx prisma migrate dev --name init_entities
```

Isso vai:
- Criar o arquivo `prisma/dev.db` (banco SQLite)
- Criar todas as tabelas (Profile, User, Address)
- Gerar o `@prisma/client`

### 4. Inicie a aplicação

```bash
npm run start:dev
```

Você verá no terminal:
```
🚀 Aplicação rodando em: http://localhost:3001
📚 Swagger disponível em: http://localhost:3001/api/docs
```

---

## 📚 Documentação Swagger

Acesse no navegador: **http://localhost:3001/api/docs**

Lá você encontra todas as rotas documentadas e pode testá-las diretamente.

---

## 🔁 Ordem de Testes Sugerida

### 1. Criar Perfis (POST /profile)

```json
{ "name": "ADMIN" }
{ "name": "USER" }
```

### 2. Criar Usuários (POST /user)

Use o `id` do perfil criado acima:

```json
{
  "name": "João da Silva",
  "email": "joao@email.com",
  "password": "senha123",
  "profileId": "<id-do-perfil>"
}
```

### 3. Criar Endereço (POST /address)

Use o `id` do usuário criado:

```json
{
  "street": "Rua das Flores",
  "number": 123,
  "city": "Goiânia",
  "state": "GO",
  "zipCode": "74000-000",
  "userId": "<id-do-usuario>"
}
```

### 4. Listar todos
- GET /profile
- GET /user
- GET /address

### 5. Buscar por ID
- GET /profile/:id
- GET /user/:id
- GET /address/:id

### 6. Atualizar (PATCH)
- PATCH /user/:id → `{ "name": "Novo Nome" }`

### 7. Deletar
- DELETE /address/:id → Remove o endereço
- DELETE /user/:id → Remove o usuário (e o endereço via Cascade)

---

## 📁 Estrutura do Projeto

```
src/
├── main.ts                  # Entry point + Swagger config
├── app.module.ts            # Módulo raiz
├── prisma/
│   ├── prisma.module.ts     # Módulo global do Prisma
│   └── prisma.service.ts    # Serviço de conexão com o banco
├── profile/
│   ├── dto/
│   │   ├── create-profile.dto.ts
│   │   └── update-profile.dto.ts
│   ├── profile.controller.ts
│   ├── profile.service.ts
│   └── profile.module.ts
├── user/
│   ├── dto/
│   │   ├── create-user.dto.ts
│   │   └── update-user.dto.ts
│   ├── user.controller.ts
│   ├── user.service.ts
│   └── user.module.ts
└── address/
    ├── dto/
    │   ├── create-address.dto.ts
    │   └── update-address.dto.ts
    ├── address.controller.ts
    ├── address.service.ts
    └── address.module.ts
prisma/
└── schema.prisma            # Schema do banco de dados
```

---

## 🗺️ Rotas da API

| Método | Rota           | Descrição                  |
|--------|----------------|----------------------------|
| POST   | /profile       | Criar perfil               |
| GET    | /profile       | Listar perfis              |
| GET    | /profile/:id   | Buscar perfil por ID       |
| PATCH  | /profile/:id   | Atualizar perfil           |
| DELETE | /profile/:id   | Remover perfil             |
| POST   | /user          | Criar usuário              |
| GET    | /user          | Listar usuários (sem senha)|
| GET    | /user/:id      | Buscar usuário por ID      |
| PATCH  | /user/:id      | Atualizar usuário          |
| DELETE | /user/:id      | Remover usuário            |
| POST   | /address       | Criar endereço             |
| GET    | /address       | Listar endereços           |
| GET    | /address/:id   | Buscar endereço por ID     |
| PATCH  | /address/:id   | Atualizar endereço         |
| DELETE | /address/:id   | Remover endereço           |

---

## ⚠️ Comportamentos importantes

- **Email único**: Não é possível criar dois usuários com o mesmo email.
- **Endereço 1:1**: Cada usuário pode ter no máximo 1 endereço.
- **Cascade delete**: Ao deletar um usuário, o endereço vinculado é removido automaticamente.
- **Senha oculta**: O `findAll` e `findOne` de usuários nunca retornam o campo `password`.
- **Validação**: Todos os campos são validados via `class-validator`.

---

## 🔧 Comandos úteis do Prisma

```bash
# Abrir o Prisma Studio (interface visual do banco)
npx prisma studio

# Resetar o banco de dados
npx prisma migrate reset

# Ver o status das migrações
npx prisma migrate status
```
