# 🚀 Fullstack MVC – User Management System

<div align="center">

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

Um sistema completo de gerenciamento de usuários com arquitetura MVC e stack moderna.

![Stars](https://img.shields.io/github/stars/username/repo?style=social)
![Forks](https://img.shields.io/github/forks/username/repo?style=social)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

</div>

---

## 📋 Índice
- Visão Geral  
- Recursos Principais  
- Arquitetura do Projeto  
- Tecnologias Utilizadas  
- Pré-requisitos  
- Instalação e Configuração  
- Estrutura de Pastas  
- Rotas da API  
- Executando o Projeto  
- Testes  
- Possíveis Melhorias  
- Contribuição  
- Licença  

---

## 🔍 Visão Geral
Sistema fullstack de gerenciamento de usuários usando MVC, com foco em organização, tipagem forte e boas práticas.

---

## ✨ Recursos Principais

### Backend
- CRUD completo de usuários  
- Validação com Zod  
- Middlewares (auth, logs, erros)  
- Soft delete  
- TypeScript end-to-end  

### Frontend
- Next.js 14 (App Router)  
- Tailwind CSS  
- Formulários com validação  
- Estados de loading/erro  
- SEO friendly  

---

## 🏗️ Arquitetura do Projeto

### Padrão MVC
Model → Controller → Service → Database
↑
Routes


---

## 🛠️ Tecnologias Utilizadas

### Backend
- Node.js  
- TypeScript  
- Express  
- Prisma ORM  
- PostgreSQL  
- Zod  

### Frontend
- Next.js  
- React  
- Tailwind CSS  
- Axios  
- React Hook Form  

---

## 📋 Pré-requisitos
- Node.js 18+  
- npm ou yarn  
- Git  
- PostgreSQL ou Docker  

---

## ⚙️ Instalação e Configuração

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/fullstack-mvc-user-management.git
cd fullstack-mvc-user-management

2. Backend
cd backend
npm install
cp .env.example .env

3. Frontend
cd frontend
npm install
cp .env.local.example .env.local

4. Banco de dados
docker-compose up -d
npx prisma migrate dev

📁 Estrutura de Pastas
.
├── backend
├── frontend
├── docker-compose.yml
└── README.md

🌐 Rotas da API
Método	Endpoint	Descrição
GET	/api/users	Listar usuários
POST	/api/users	Criar usuário
PUT	/api/users/:id	Atualizar usuário
DELETE	/api/users/:id	Soft delete
🚀 Executando o Projeto
Desenvolvimento
# backend
npm run dev

# frontend
npm run dev

🔮 Possíveis Melhorias

Autenticação JWT

Paginação e filtros

Testes automatizados

Swagger/OpenAPI

CI/CD

🤝 Contribuição

Fork

Crie uma branch

Commit

Pull Request

📄 Licença

Licenciado sob a MIT License.

Desenvolvido por Robert Michael


⭐ Dê uma estrela se fizer sentido.
