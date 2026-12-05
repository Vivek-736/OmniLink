<div align="center">

<img src="./logo.svg" alt="OmniLink Logo" width="116" height="116" />

# OmniLink

**A production-ready monorepo architecture for modern AI tooling.**  
Build once with a shared core and deploy everywhere — power your CLIs, local/remote MCP servers, and AI agent skills from a single source of truth.

<p>
  <img src="https://img.shields.io/badge/Bun-Workspaces-000000?style=for-the-badge&logo=bun&logoColor=white" alt="Bun Workspaces" />
  <img src="https://img.shields.io/badge/TypeScript-Strict_ES2022-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Zod-v4-3E67B1?style=for-the-badge&logo=zod&logoColor=white" alt="Zod" />
  <img src="https://img.shields.io/badge/Commander.js-v15-4F46E5?style=for-the-badge&logo=gnubash&logoColor=white" alt="Commander.js" />
  <img src="https://img.shields.io/badge/MCP_SDK-v1.32-9333EA?style=for-the-badge&logo=anthropic&logoColor=white" alt="MCP SDK" />
  <img src="https://img.shields.io/badge/Telegram-Bot_API-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram Bot API" />
</p>

[Progress Tracker](#-progress-tracker) • [Architecture](#-architecture) • [Tech Stack](#-tech-stack) • [What Has Been Built](#-what-has-been-built) • [CLI Usage](#-cli-usage) • [Project Structure](#-project-structure)

</div>

---

## 📊 Progress Tracker

Track the rollout of OmniLink's shared core and its multi-surface delivery targets:

| Surface / Milestone | Package | Status | Notes |
| :--- | :--- | :--- | :--- |
| **Monorepo Workspace** | `omnilink-workspace` | ![Complete](https://img.shields.io/badge/Status-Complete-10B981?style=flat-square) | Bun workspaces (`packages/*`) & strict TypeScript config |
| **Shared Core** | `omnilink-core` | ![Complete](https://img.shields.io/badge/Status-Complete-10B981?style=flat-square) | Zod schemas, TypeScript types & `sendTelegramMessage` |
| **CLI** | `omnilink` | ![Complete](https://img.shields.io/badge/Status-Complete-10B981?style=flat-square) | Commander CLI with `telegram <chatId> <message>` |
| **Local MCP Server** | `omnilink-mcp` | ![In Progress](https://img.shields.io/badge/Status-In_Progress-6366F1?style=flat-square) | Dependencies configured (`@modelcontextprotocol/sdk`, `zod`, `omnilink-core`) |
| **Remote MCP Server** | — | ![Planned](https://img.shields.io/badge/Status-Planned-9333EA?style=flat-square) | Hosted MCP transport powered by `omnilink-core` |
| **AI Agent Skills** | — | ![Planned](https://img.shields.io/badge/Status-Planned-9333EA?style=flat-square) | Reusable agent skills backed by shared core operations |

---

## 🧭 Architecture

OmniLink isolates all validation contracts and business logic inside `omnilink-core` so every runtime surface stays thin, consistent, and type-safe.

```mermaid
flowchart LR
    Core["omnilink-core<br/>(Zod Schemas + Operations)"]
    Core --> CLI["packages/cli (omnilink)<br/>Terminal CLI · Complete"]
    Core --> LocalMCP["packages/local-mcp (omnilink-mcp)<br/>Local MCP Server · In Progress"]
    Core -.-> RemoteMCP["Remote MCP Server<br/>Hosted Transport · Planned"]
    Core -.-> Skills["AI Agent Skills<br/>Agent Workflows · Planned"]

    style Core fill:#4F46E5,stroke:#312E81,color:#FFFFFF
    style CLI fill:#10B981,stroke:#047857,color:#FFFFFF
    style LocalMCP fill:#6366F1,stroke:#4338CA,color:#FFFFFF
    style RemoteMCP fill:#9333EA,stroke:#6B21A8,color:#FFFFFF,stroke-dasharray: 5 5
    style Skills fill:#9333EA,stroke:#6B21A8,color:#FFFFFF,stroke-dasharray: 5 5
```

> [!TIP]
> **Single Source of Truth**: Updating a schema or operation in `packages/core` automatically propagates type safety and runtime validation across the CLI and MCP servers.

---

## 🛠️ Tech Stack

| Layer | Technology | Version / Config | Role |
| :--- | :--- | :--- | :--- |
| **Runtime & Package Manager** | [Bun](https://bun.sh/) | Workspaces (`packages/*`) | Fast TypeScript execution, `.env` loading, and workspace linking |
| **Language** | TypeScript | `ES2022`, `ESNext`, `Bundler`, `strict: true` | End-to-end static type safety |
| **Validation & Contracts** | Zod | `^4.4.3` (`core`), `^4.6.7` (`local-mcp`) | Runtime input, request, and response validation |
| **CLI Framework** | Commander.js | `^15.1.0` | Command parsing, arguments, and help output |
| **MCP SDK** | `@modelcontextprotocol/sdk` | `^1.32.2` | Model Context Protocol server primitives |
| **Integrations** | Telegram Bot API | Native `fetch` (`sendMessage`) | Outbound messaging via HTTP `POST` |

---

## 🧩 What Has Been Built

### 1. Shared Core (`packages/core`)
- **`src/schemas.ts`**: End-to-end Zod schemas and inferred TypeScript types:
  - `telegramMessageInputSchema` (`chatId`, `message`)
  - `telegramMessageOptionsSchema` (extends input with `botToken`)
  - `telegramSendMessageRequestSchema` (`chat_id`, `text`)
  - `telegramSendMessageResponseSchema` (`ok`, `result.message_id`, `description`)
  - `telegramMessageOutputSchema` (`ok: true`, `messageId`, `chatId`)
- **`src/operations.ts`**: `sendTelegramMessage` validates input, dispatches a `POST` request to `https://api.telegram.org/bot<token>/sendMessage`, validates the API response, and returns a typed result.
- **`src/index.ts`**: Re-exports all schemas, types, and operations under `omnilink-core`.

### 2. CLI (`packages/cli`)
- **`src/index.ts`**: Built with `commander` and linked to `omnilink-core` via `workspace:*`.
- Reads `TELEGRAM_BOT_TOKEN` from the environment, validates `<chatId>` and `<message>`, executes `sendTelegramMessage`, and prints the delivery confirmation and message ID.

### 3. Local MCP Server (`packages/local-mcp`)
- **`package.json`**: Initialized as `omnilink-mcp` with `@modelcontextprotocol/sdk`, `zod`, and `omnilink-core` (`workspace:*`), ready for exposing core operations as MCP tools.

---

## 🚀 Getting Started

1. **Install dependencies** from the repository root:

   ```bash
   bun install
   ```

2. **Configure environment variables** in `.env` at the project root:

   ```env
   TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here
   ```

> [!IMPORTANT]
> Keep `.env` out of version control (already listed in `.gitignore`). Bun loads `.env` automatically when running workspace scripts.

---

## 💻 CLI Usage

Run the CLI from the repository root using the `dev:cli` script:

```bash
bun run dev:cli telegram "<chatId>" "<message>"
```

### Example

```bash
bun run dev:cli telegram "5907735177" "This is another CLI message"
```

Expected output:

```text
Sent Telegram message to chat 5907735177.
Telegram message ID: 6
```

### Arguments

- `<chatId>` — Target Telegram chat ID
- `<message>` — Message text to send

### 🔍 What Happens Under the Hood

```mermaid
sequenceDiagram
    actor User
    participant Bun as Bun Workspace (dev:cli)
    participant CLI as packages/cli (Commander)
    participant Core as packages/core (omnilink-core)
    participant TG as Telegram Bot API

    User->>Bun: bun run dev:cli telegram "<chatId>" "<message>"
    Bun->>CLI: Executes packages/cli/src/index.ts + loads .env
    CLI->>CLI: Parses args & reads TELEGRAM_BOT_TOKEN
    CLI->>Core: sendTelegramMessage({ botToken, chatId, message })
    Core->>Core: Validates input & payload with Zod schemas
    Core->>TG: POST /bot<token>/sendMessage
    TG-->>Core: JSON response { ok, result: { message_id } }
    Core->>Core: Validates response & builds TelegramMessageOutput
    Core-->>CLI: Returns { ok: true, chatId, messageId }
    CLI-->>User: Prints chat confirmation & message ID
```

1. **Workspace Script Dispatch**: `bun run dev:cli` resolves to `bun run packages/cli/src/index.ts` in the root `package.json`.
2. **Argument & Environment Parsing**: `commander` in `packages/cli/src/index.ts` parses the `telegram` subcommand, `<chatId>`, and `<message>`, and reads `TELEGRAM_BOT_TOKEN` from `process.env`.
3. **Core Delegation**: The CLI calls `sendTelegramMessage({ botToken, chatId, message })` imported from `omnilink-core` (`workspace:*`).
4. **Schema Validation**: `packages/core/src/operations.ts` validates the options with `telegramMessageOptionsSchema` and constructs a validated API payload using `telegramSendMessageRequestSchema` (Zod).
5. **API Request & Typed Output**: `omnilink-core` sends a `POST` request to `https://api.telegram.org/bot<token>/sendMessage` via `fetch`, validates the response with `telegramSendMessageResponseSchema`, and returns a typed `TelegramMessageOutput` (`ok`, `chatId`, `messageId`) for the CLI to print.

---

## 📁 Project Structure

```text
omni-link/
├── logo.svg                  # OmniLink brand mark (indigo-to-purple gradient)
├── package.json              # Bun workspace root & scripts (dev:cli)
├── tsconfig.json             # Strict ES2022 / Bundler TypeScript config
├── README.md
└── packages/
    ├── core/                 # omnilink-core: Zod schemas & shared operations
    │   ├── package.json
    │   └── src/
    │       ├── index.ts
    │       ├── operations.ts
    │       └── schemas.ts
    ├── cli/                  # omnilink: Commander CLI entrypoint
    │   ├── package.json
    │   └── src/
    │       └── index.ts
    └── local-mcp/            # omnilink-mcp: Local MCP server package
        └── package.json
```

---

<div align="center">

Engraved with passion by [Vivek](https://github.com/Vivek-736)

<a href="https://github.com/Vivek-736">
  <img src="https://img.shields.io/badge/GitHub-Vivek--736-181717?style=for-the-badge&logo=github&logoColor=white" alt="Vivek on GitHub" />
</a>

</div>