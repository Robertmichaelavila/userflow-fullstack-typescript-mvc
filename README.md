🚀 Fullstack MVC - User Management System
<div align="center">
https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white
https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white
https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white
https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white
https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white

Um sistema completo de gerenciamento de usuários desenvolvido com arquitetura MVC, TypeScript e stack moderna

https://img.shields.io/github/stars/username/repo?style=social
https://img.shields.io/github/forks/username/repo?style=social
https://img.shields.io/badge/License-MIT-yellow.svg

</div>
📋 Índice
Visão Geral

Recursos Principais

Arquitetura do Projeto

Tecnologias Utilizadas

Pré-requisitos

Instalação e Configuração

Estrutura de Pastas

Rotas da API

Executando o Projeto

Testando a API

Exemplos de Uso

Diagramas de Arquitetura

Possíveis Melhorias

Contribuição

Licença

🔍 Visão Geral
Este projeto é um sistema completo de gerenciamento de usuários desenvolvido com arquitetura MVC (Model-View-Controller) seguindo as melhores práticas de desenvolvimento fullstack. O sistema demonstra uma implementação real de:

✅ Backend RESTful API com Node.js, Express e TypeScript

✅ Frontend moderno com Next.js 14 (App Router) e Tailwind CSS

✅ Banco de dados relacional com PostgreSQL e Prisma ORM

✅ Validação de dados com Zod

✅ Autenticação simples via API Key

✅ Arquitetura limpa com separação de responsabilidades

✨ Recursos Principais
Backend (API)
CRUD Completo - Create, Read, Update, Delete de usuários

Validação de Dados - Schema validation com Zod

Middleware Chain - Logging, autenticação, tratamento de erros

Soft Delete - Deleção lógica com flag isActive

Type Safety - Tipagem completa com TypeScript

Documentação Automática - Rotas auto-descritivas

Frontend (Interface)
Interface Responsiva - Design moderno com Tailwind CSS

SPA Experience - Navegação client-side com Next.js

Formulários Inteligentes - Validação em tempo real

Feedback Visual - Estados de loading, sucesso e erro

Gerenciamento de Estado - Hooks React para data fetching

SEO Friendly - Meta tags e estrutura semântica

🏗️ Arquitetura do Projeto
Padrão MVC
text
┌─────────────────────────────────────────────────────────────┐
│                        Arquitetura MVC                       │
├─────────────────┬─────────────────┬─────────────────────────┤
│     Model       │     View        │      Controller         │
├─────────────────┼─────────────────┼─────────────────────────┤
│ - Interfaces    │ - Componentes   │ - Manipula requests     │
│ - Types         │ - Páginas       │ - Valida dados          │
│ - Entities      │ - Layout        │ - Chama Services        │
│ - DTOs          │ - Estilos       │ - Retorna responses     │
└─────────────────┴─────────────────┴─────────────────────────┘
Fluxo de Dados
text
┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐
│  Front  │ →  │  Route  │ →  │ Control │ →  │ Service │ →  │   DB    │
│   End   │    │         │    │   -ler  │    │         │    │         │
└─────────┘    └─────────┘    └─────────┘    └─────────┘    └─────────┘
     │              │              │              │              │
     │              │              │              │              │
     ▼              ▼              ▼              ▼              ▼
┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐
│ Next.js │    │ Express │    │  MVC    │    │ Prisma  │   │ Postgres│
│   App   │    │ Router  │    │ Pattern │    │   ORM   │    │         │
└─────────┘    └─────────┘    └─────────┘    └─────────┘    └─────────┘
🛠️ Tecnologias Utilizadas
Backend Stack
Tecnologia	Versão	Finalidade
Node.js	18.x+	Runtime JavaScript no servidor
TypeScript	5.x	Tipagem estática e segurança
Express.js	4.x	Framework web para Node.js
Prisma ORM	5.x	ORM e migrações de banco de dados
PostgreSQL	15.x	Banco de dados relacional
Zod	3.x	Validação de schemas TypeScript
Nodemon	3.x	Reinício automático em desenvolvimento
Frontend Stack
Tecnologia	Versão	Finalidade
Next.js	14.x	Framework React com App Router
React	18.x	Biblioteca para interfaces
TypeScript	5.x	Tipagem estática no frontend
Tailwind CSS	3.x	Framework CSS utility-first
Axios	1.x	Cliente HTTP para API calls
React Hook Form	7.x	Gerenciamento de formulários
Ferramentas de Desenvolvimento
Ferramenta	Finalidade
Git	Controle de versão
Docker	Containerização do PostgreSQL
Postman/cURL	Teste de APIs
VS Code	Editor de código
📋 Pré-requisitos
Antes de começar, verifique se você tem instalado:

Node.js (v18 ou superior)

npm ou yarn

Git

PostgreSQL (ou Docker)

Docker (opcional, para banco de dados)

⚙️ Instalação e Configuração
1. Clone o repositório
bash
git clone https://github.com/seu-usuario/fullstack-mvc-user-management.git
cd fullstack-mvc-user-management
2. Configuração do Backend
bash
# Acesse a pasta do backend
cd backend

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
Edite o arquivo .env com suas configurações:

env
# Banco de dados (PostgreSQL)
DATABASE_URL="postgresql://user:password@localhost:5432/mvc_db"

# Configurações do servidor
PORT=3000
NODE_ENV=development
3. Configuração do Frontend
bash
# Acesse a pasta do frontend
cd ../frontend

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.local.example .env.local
Edite o arquivo .env.local:

env
# URL da API backend
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_API_KEY=secret-key
4. Banco de Dados (com Docker - opcional)
bash
# Na raiz do projeto, execute:
docker-compose up -d

# Ou configure manualmente um banco PostgreSQL
5. Migrações do Banco de Dados
bash
# No diretório backend, execute:
npx prisma migrate dev --name init
npx prisma generate
📁 Estrutura de Pastas
text
fullstack-mvc-user-management/
├── backend/                    # Backend API
│   ├── src/
│   │   ├── config/            # Configurações (database, etc.)
│   │   ├── controllers/       # Controllers (lógica HTTP)
│   │   ├── services/          # Services (regras de negócio)
│   │   ├── models/            # Models (interfaces/types)
│   │   ├── routes/            # Rotas da API
│   │   ├── middleware/        # Middlewares
│   │   ├── prisma/            # Schema Prisma
│   │   └── utils/             # Utilitários
│   ├── .env                   # Variáveis de ambiente
│   ├── package.json           # Dependências backend
│   └── tsconfig.json          # Configuração TypeScript
│
├── frontend/                   # Frontend Next.js
│   ├── app/                   # App Router do Next.js 14
│   │   ├── layout.tsx        # Layout principal
│   │   ├── page.tsx          # Página inicial
│   │   ├── users/            # Rotas de usuários
│   │   └── api/              # API routes do Next.js
│   ├── components/            # Componentes React
│   ├── services/              # Serviços API
│   ├── types/                 # Tipos TypeScript
│   ├── utils/                 # Utilitários
│   ├── .env.local            # Variáveis de ambiente
│   ├── package.json          # Dependências frontend
│   └── tailwind.config.js    # Configuração Tailwind
│
├── docker-compose.yml         # Configuração Docker
├── README.md                  # Este arquivo
└── LICENSE                    # Licença do projeto
🌐 Rotas da API
Endpoints Principais
Método	Endpoint	Descrição	Autenticação
GET	/api	Informações da API	❌
GET	/api/health	Health check do sistema	❌
GET	/api/users	Listar todos os usuários	✅
GET	/api/users/:id	Buscar usuário por ID	✅
POST	/api/users	Criar novo usuário	✅
PUT	/api/users/:id	Atualizar usuário	✅
DELETE	/api/users/:id	Deletar usuário (soft delete)	✅
Exemplo de Request/Response
GET /api/users

json
// Request Headers
{
  "x-api-key": "secret-key"
}

// Response (200 OK)
{
  "success": true,
  "data": [
    {
      "id": 1,
      "email": "user@example.com",
      "name": "John Doe",
      "age": 30,
      "isActive": true,
      "createdAt": "2024-01-01T10:00:00.000Z",
      "updatedAt": "2024-01-01T10:00:00.000Z"
    }
  ],
  "message": "Users retrieved successfully"
}
POST /api/users

json
// Request Body
{
  "email": "newuser@example.com",
  "name": "New User",
  "age": 25
}

// Response (201 Created)
{
  "success": true,
  "data": {
    "id": 2,
    "email": "newuser@example.com",
    "name": "New User",
    "age": 25,
    "isActive": true,
    "createdAt": "2024-01-01T11:00:00.000Z",
    "updatedAt": "2024-01-01T11:00:00.000Z"
  },
  "message": "User created successfully"
}
🚀 Executando o Projeto
Desenvolvimento Local
Backend:

bash
cd backend
npm run dev
# Servidor rodando em: http://localhost:3000
Frontend:

bash
cd frontend
npm run dev
# Aplicação rodando em: http://localhost:3001
Produção
Backend:

bash
cd backend
npm run build
npm start
Frontend:

bash
cd frontend
npm run build
npm start
Docker Compose (Tudo junto)
bash
# Na raiz do projeto
docker-compose up --build
# Backend: http://localhost:3000
# Frontend: http://localhost:3001
# PostgreSQL: localhost:5432
🔧 Testando a API
Com cURL
bash
# Health Check
curl http://localhost:3000/api/health

# Listar usuários
curl -H "x-api-key: secret-key" http://localhost:3000/api/users

# Criar usuário
curl -X POST \
  -H "Content-Type: application/json" \
  -H "x-api-key: secret-key" \
  -d '{"email":"test@example.com","name":"Test User","age":30}' \
  http://localhost:3000/api/users
Com Postman/Insomnia
Importe a collection docs/API_Collection.json

Configure o environment com:

base_url: http://localhost:3000/api

api_key: secret-key

Testes Automatizados
bash
# No diretório backend
npm test
📊 Diagramas de Arquitetura
Diagrama de Sequência (Criação de Usuário)
text
┌─────────┐     ┌─────────┐     ┌────────────┐     ┌─────────┐     ┌─────────┐
│   UI    │     │  Route  │     │ Controller │     │ Service │     │   DB    │
└────┬────┘     └────┬────┘     └─────┬──────┘     └────┬────┘     └────┬────┘
     │                │                │                 │               │
     │ POST /users    │                │                 │               │
     │───────────────>│                │                 │               │
     │                │ validate()     │                 │               │
     │                │───────────────>│                 │               │
     │                │                │ createUser()    │               │
     │                │                │────────────────>│               │
     │                │                │                 │ validate data │
     │                │                │                 │──────────────>│
     │                │                │                 │               │
     │                │                │                 │    INSERT     │
     │                │                │                 │──────────────>│
     │                │                │                 │               │
     │                │                │                 │<──────────────│
     │                │                │                 │               │
     │                │                │<────────────────│               │
     │                │                │                 │               │
     │<───────────────│<───────────────│                 │               │
     │    201 OK      │                │                 │               │
Diagrama de Componentes
text
┌─────────────────────────────────────────────────────────────────────┐
│                        Fullstack MVC System                          │
├───────────────────────┬─────────────────────┬───────────────────────┤
│      Frontend         │      Backend        │      Database         │
├───────────────────────┼─────────────────────┼───────────────────────┤
│ ┌─────────────────┐   │ ┌─────────────────┐ │ ┌─────────────────┐   │
│ │  Next.js App    │◄─┼─┤  Express API    │ │ │  PostgreSQL     │   │
│ │  - Components   │   │ │  - Controllers  │ │ │  - Users Table  │   │
│ │  - Pages        │   │ │  - Services     │◄─┼─┤  - Relations    │   │
│ │  - Layout       │   │ │  - Models       │ │ │                 │   │
│ └─────────────────┘   │ └─────────────────┘ │ └─────────────────┘   │
│                       │                     │                       │
│ ┌─────────────────┐   │ ┌─────────────────┐ │                       │
│ │ Tailwind CSS    │   │ │  Prisma ORM     │ │                       │
│ │ - Styling       │   │ │  - Schema       │ │                       │
│ │ - Responsive    │   │ │  - Migrations   │ │                       │
│ └─────────────────┘   │ └─────────────────┘ │                       │
└───────────────────────┴─────────────────────┴───────────────────────┘
🎯 Exemplos de Uso
Caso de Uso 1: Cadastro de Novo Usuário
Acesse http://localhost:3001

Clique em "Novo Usuário"

Preencha o formulário:

Nome: João Silva

Email: joao@exemplo.com

Idade: 28 (opcional)

Clique em "Criar"

Sistema redireciona para lista de usuários

Caso de Uso 2: Atualização de Usuário
Na lista de usuários, clique em "Editar"

Modifique os campos desejados

Clique em "Atualizar"

Sistema mostra confirmação e atualiza a lista

Caso de Uso 3: Deleção de Usuário
Na lista de usuários, clique em "Excluir"

Confirme a ação no diálogo

Sistema realiza soft delete (isActive = false)

Usuário desaparece da lista (mas permanece no banco)

🔮 Possíveis Melhorias
Prioridade Alta
Autenticação JWT com refresh tokens

Upload de fotos de perfil

Paginação na listagem de usuários

Filtros e busca por nome/email

Logging estruturado (Winston/Pino)

Prioridade Média
Testes unitários e de integração (Jest/Vitest)

Documentação Swagger/OpenAPI

Rate limiting e proteção DDoS

Cache com Redis

Deploy automatizado (CI/CD)

Prioridade Baixa
Internacionalização (i18n)

Tema claro/escuro

Exportação de dados (CSV/Excel)

Notificações por email

Dashboard com métricas

🤝 Contribuição
Contribuições são bem-vindas! Siga estes passos:

Fork o projeto

Crie uma branch para sua feature (git checkout -b feature/AmazingFeature)

Commit suas mudanças (git commit -m 'Add some AmazingFeature')

Push para a branch (git push origin feature/AmazingFeature)

Abra um Pull Request

Guia de Estilo de Código
Use TypeScript com strict mode

Siga o padrão de commits convencionais

Mantenha a arquitetura MVC

Documente novas funcionalidades

Adicione testes para novas features

📄 Licença
Este projeto está licenciado sob a Licença MIT - veja o arquivo LICENSE para detalhes.

text
MIT License

Copyright (c) 2024 Seu Nome

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
✨ Agradecimentos
Equipe da comunidade TypeScript - Por criar uma ferramenta incrível

Time do Next.js - Por revolucionar o desenvolvimento React

Criadores do Prisma - Por simplificar o trabalho com bancos de dados

Você - Por usar e contribuir com este projeto!

<div align="center">
Desenvolvido com ❤️ por [Seu Nome]

https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white
https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white
https://img.shields.io/badge/Portfolio-FF5722?style=for-the-badge&logo=todoist&logoColor=white

⭐ Se este projeto foi útil para você, considere dar uma estrela no GitHub!

</div>