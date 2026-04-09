# 🧙‍♂️ RPG Character System API

## 📌 Descrição

API backend desenvolvida em **Node.js** para gerenciamento de personagens de RPG.
Permite realizar operações completas de CRUD utilizando dois bancos de dados distintos:

* **MySQL** (relacional)
* **MongoDB** (não relacional)

---

## 🎯 Objetivo

* Utilizar **Docker Compose**
* Subir **dois bancos de dados simultaneamente**
* Implementar **CRUD completo para cada banco**
* Aplicar **arquitetura em camadas**
* Atender aos requisitos de um **trabalho acadêmico**

---

## 🛠️ Tecnologias Utilizadas

* Node.js
* Express
* MySQL
* MongoDB
* Docker
* Docker Compose

---

## 🧱 Arquitetura do Projeto

rpg-character-system/
├── src/
│   ├── config/
│   │   ├── mysql.js
│   │   └── mongodb.js
│   ├── models/
│   │   ├── mysql/
│   │   │   └── Character.js
│   │   └── mongodb/
│   │       └── Character.js
│   ├── services/
│   │   └── characterService.js
│   ├── controllers/
│   │   └── characterController.js
│   ├── routes/
│   │   └── characterRoutes.js
│   └── app.js
├── .env.example
├── .gitignore
├── docker-compose.yml
├── Dockerfile
└── package.json

---

## 🐳 Como Executar o Projeto

### 1. Clonar o repositório

```bash
git clone <seu-repositorio>
cd rpg-character-system
```

### 2. Criar arquivo `.env`

Crie um arquivo `.env` na raiz do projeto com as variáveis necessárias para conexão com os bancos.

### 3. Subir os containers

```bash
docker compose down -v
docker compose up --build
```

---

## 🌐 Acesso à API

```
http://localhost:3000
```

### 🔍 Rota de teste

```
GET /health
```

---

## 📦 Rotas da API

* `POST /api/characters` → Criar personagem
* `GET /api/characters` → Listar todos
* `GET /api/characters/:id` → Buscar por ID
* `PUT /api/characters/:id` → Atualizar
* `DELETE /api/characters/:id` → Deletar

---

## 🧪 Exemplo de JSON

```json
{
    "nome": "Aragorn",
    "classe": "Guerreiro",
    "nivel": 15,
    "forca": 85,
    "inteligencia": 60
}
```

---

## 📚 Observações

* Utiliza dois bancos para demonstrar diferenças entre modelos **relacional** e **não relacional**
* Dados persistidos via **volumes Docker**
* Implementação com **retry de conexão** para evitar falhas na inicialização

---

## 👨‍💻 Autor

Ana Mendes

---

## 📌 Finalidade

Projeto desenvolvido para fins acadêmicos com foco em backend, bancos de dados e conteinerização.
