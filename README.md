<div align="center">

<img src="docs/logo.svg" width="84" alt="DevPilot logo" />

# DevPilot

**Navigate any codebase by asking.**<br/>
Index your GitHub repositories and chat with them. Every answer cites the exact file and lines it came from.

[![Next.js](https://img.shields.io/badge/Next.js_16-0f172a?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot_4-0d9488?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![pgvector](https://img.shields.io/badge/Postgres_+_pgvector-336791?style=for-the-badge&logo=postgresql&logoColor=white)](https://github.com/pgvector/pgvector)
[![Ollama](https://img.shields.io/badge/Ollama-local_models-f2b630?style=for-the-badge&logoColor=black)](https://ollama.com)

[Features](#-features) · [How it works](#-how-it-works) · [Quick start](#-quick-start) · [Themes](#-themes) · [Configuration](#-configuration)

</div>

---

## ✨ Features

| | |
|---|---|
| 🔐 **GitHub sign-in** | OAuth login; public and private repositories; tokens are encrypted at rest. |
| 🧭 **Cited answers** | Retrieval-augmented chat. Each answer links to the file and line range it used. |
| 🏠 **Fully local AI** | Chat and embeddings run on [Ollama](https://ollama.com): no API keys, no code leaves your machine. |
| ⚡ **Streaming chat** | Responses stream token by token, with Markdown and syntax-highlighted code. |
| 🎨 **Five themes** | Light, Dark, Dusk Cream, Strawberry and Night Flight, switchable in one click. |

## 🧠 How it works

```mermaid
flowchart LR
    A[GitHub repo] -->|REST API| B[Chunker]
    B -->|nomic-embed-text| C[(pgvector)]
    D[Your question] -->|embed| C
    C -->|top-k chunks| E[Prompt builder]
    E -->|llama3.2| F[Streaming answer + citations]
```

1. **Connect**: sign in with GitHub and pick a repository.
2. **Index**: source files are filtered, split into ~800-character chunks, embedded and stored in Postgres with pgvector.
3. **Ask**: your question is embedded, the closest chunks are retrieved, and the model answers using only that context, returning citations.

## 🧰 Tech stack

| Layer | Tools |
|---|---|
| Frontend | Next.js 16 · React 19 · Tailwind CSS 4 · shadcn/ui (Base UI) · TanStack Query · Streamdown |
| Backend | Spring Boot 4 · Spring Security OAuth2 · Spring Data JPA · Spring AI |
| Data | PostgreSQL 16 + pgvector (HNSW, cosine) |
| AI | Ollama: `llama3.2:3b` for chat, `nomic-embed-text` for embeddings |

## 🚀 Quick start

**Prerequisites:** Java 25, Node 20+, Docker, [Ollama](https://ollama.com).

```bash
# 1. Database (Postgres + pgvector on port 5433)
docker compose up -d

# 2. Local models
ollama pull llama3.2:3b
ollama pull nomic-embed-text

# 3. Backend (http://localhost:8080)
cd backend
export GITHUB_CLIENT_ID=...        # see "Configuration"
export GITHUB_CLIENT_SECRET=...
./mvnw spring-boot:run

# 4. Frontend (http://localhost:3000)
cd frontend
npm install
npm run dev
```

On Windows PowerShell use `$env:GITHUB_CLIENT_ID="..."` instead of `export`.

## 🔧 Configuration

Create a **GitHub OAuth App** at *Settings → Developer settings → OAuth Apps* with:

- Homepage URL: `http://localhost:3000`
- Callback URL: `http://localhost:8080/login/oauth2/code/github`

| Variable | Purpose |
|---|---|
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | Credentials of your OAuth App (required) |
| `TOKEN_ENCRYPTOR_PASSWORD` | Long random string used to encrypt stored GitHub tokens |
| `TOKEN_ENCRYPTOR_SALT` | Hex string, even length |
| `NEXT_PUBLIC_API_BASE_URL` | Frontend → backend URL (default `http://localhost:8080`, see `frontend/.env.example`) |

> [!WARNING]
> Never commit real secrets. The backend reads them from environment variables only.

## 🎨 Themes

Open the palette button in the header to switch. The choice is remembered.

| Theme | Mood | Accent |
|---|---|---|
| **Light** | Chart-paper white | Instrument teal |
| **Dark** | Cockpit panel | Bright teal |
| **Dusk Cream** | Warm evening paper | Terracotta |
| **Strawberry** | Soft cream and pink | Crimson |
| **Night Flight** | Navy night sky | Amber glow |

Themes are plain CSS variable sets in `frontend/app/globals.css`; adding one takes a single block plus an entry in `components/ui/mode-toggle.tsx`.

## 🗂 Project layout

```
devPilot/
├── backend/    Spring Boot API: auth, repos, indexing, RAG chat
├── frontend/   Next.js app: landing, dashboard, chat
├── docker/     Postgres init (pgvector extension)
└── docker-compose.yml
```

## 📄 License

No license has been chosen yet. All rights reserved by the author until one is added.
