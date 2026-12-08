<div align="center">

<img 
  src="./logo.svg" 
  alt="OmniLink Logo" 
  width="116" 
  height="116" 
/>

# OmniLink

**A production-ready monorepo architecture for modern AI tooling.**  
Build once with a shared core and deploy everywhere — power your CLIs, local/remote MCP servers, and AI agent skills from a single source of truth.

<p>
  <img src="https://img.shields.io/badge/npm-%40vivek--dev--7-CB3837?style=for-the-badge&logo=npm&logoColor=white" alt="npm @vivek-dev-7" />
  <img src="https://img.shields.io/badge/Clerk-OAuth_%26_DCR-6C47FF?style=for-the-badge&logo=clerk&logoColor=white" alt="Clerk OAuth & DCR" />
  <img src="https://img.shields.io/badge/Bun-Workspaces-000000?style=for-the-badge&logo=bun&logoColor=white" alt="Bun Workspaces" />
  <img src="https://img.shields.io/badge/TypeScript-Strict_ES2022-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Zod-v4-3E67B1?style=for-the-badge&logo=zod&logoColor=white" alt="Zod" />
  <img src="https://img.shields.io/badge/Commander.js-v15-4F46E5?style=for-the-badge&logo=gnubash&logoColor=white" alt="Commander.js" />
  <img src="https://img.shields.io/badge/MCP_SDK-v1.32-9333EA?style=for-the-badge&logo=anthropic&logoColor=white" alt="MCP SDK" />
  <img src="https://img.shields.io/badge/Hono-v4-E36002?style=for-the-badge&logo=hono&logoColor=white" alt="Hono" />
  <img src="https://img.shields.io/badge/Telegram-Bot_API-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram Bot API" />
</p>

[Progress Tracker](#-progress-tracker) • [Architecture](#-architecture) • [Tech Stack](#-tech-stack) • [What Has Been Built](#-what-has-been-built) • [CLI Usage](#-cli-usage) • [Local MCP Usage](#-local-mcp-server-usage) • [Remote MCP Usage](#-remote-mcp-server-usage) • [Project Structure](#-project-structure)

</div>

---

## 📊 Progress Tracker

Track the rollout of OmniLink's shared core and its multi-surface delivery targets:

| Surface / Milestone | Package | Status | Notes |
| :--- | :--- | :--- | :--- |
| **Monorepo Workspace** | `omnilink-workspace` | ![Complete](https://img.shields.io/badge/Status-Complete-10B981?style=flat-square) | Bun workspaces (`apps/*`, `packages/*`) & strict TypeScript config |
| **Shared Core** | `@vivek-dev-7/omnilink-core` | ![Complete](https://img.shields.io/badge/Status-Complete-10B981?style=flat-square) | Zod schemas, TypeScript types & `sendTelegramMessage` |
| **CLI** | `@vivek-dev-7/omnilink` | ![Complete](https://img.shields.io/badge/Status-Complete-10B981?style=flat-square) | Commander CLI with `init` & `telegram <chatId> <message>` |
| **Local MCP Server** | `@vivek-dev-7/omnilink-mcp` | ![Complete](https://img.shields.io/badge/Status-Complete-10B981?style=flat-square) | Stdio MCP server (`omnilink-local`) exposing the `telegram` tool via `@vivek-dev-7/omnilink-core` |
| **Remote MCP Server** | `omnilink-remote-mcp` | ![Complete](https://img.shields.io/badge/Status-Complete-10B981?style=flat-square) | Hono + Streamable HTTP MCP server (`omnilink-remote`) protected by Clerk OAuth & DCR |
| **Formatting, Linting & Typecheck** | `omnilink-workspace` | ![Complete](https://img.shields.io/badge/Status-Complete-10B981?style=flat-square) | `oxfmt`, `oxlint --deny-warnings`, and `tsc --noEmit` across the workspace |
| **Package Bundling** | `@vivek-dev-7/*` | ![Complete](https://img.shields.io/badge/Status-Complete-10B981?style=flat-square) | `tsdown` ESM + `.d.ts` + sourcemap builds for `core`, `cli`, and `local-mcp` |
| **npm Publishing** | `@vivek-dev-7/*` | ![Complete](https://img.shields.io/badge/Status-Complete-10B981?style=flat-square) | Public npm packages with `dist/` exports, `bin` entrypoints, `pack:dry`, and `prepublishOnly` |
| **AI Agent Skills** | `skills/*` | ![Complete](https://img.shields.io/badge/Status-Complete-10B981?style=flat-square) | Reusable agent skills (`omnilink-telegram`, `omnilink-setup`) |

---

## 🧭 Architecture

OmniLink isolates all validation contracts and business logic inside `omnilink-core` so every runtime surface stays thin, consistent, and type-safe.

```mermaid
flowchart LR
    Core["@vivek-dev-7/omnilink-core<br/>(Zod Schemas + Operations)"]
    Core --> CLI["packages/cli (@vivek-dev-7/omnilink)<br/>Terminal CLI · Complete"]
    Core --> LocalMCP["packages/local-mcp (@vivek-dev-7/omnilink-mcp)<br/>Local MCP Server · Complete"]
    Core --> RemoteMCP["apps/remote-mcp (omnilink-remote-mcp)<br/>Remote MCP Server · Complete"]
    Core --> Skills["skills/*<br/>AI Agent Skills · Complete"]

    style Core fill:#4F46E5,stroke:#312E81,color:#FFFFFF
    style CLI fill:#10B981,stroke:#047857,color:#FFFFFF
    style LocalMCP fill:#10B981,stroke:#047857,color:#FFFFFF
    style RemoteMCP fill:#10B981,stroke:#047857,color:#FFFFFF
    style Skills fill:#10B981,stroke:#047857,color:#FFFFFF
```

> [!TIP]
> **Single Source of Truth**: Updating a schema or operation in `packages/core` automatically propagates type safety and runtime validation across the CLI and MCP servers.

---

## 🛠️ Tech Stack

| Layer | Technology | Version / Config | Role |
| :--- | :--- | :--- | :--- |
| **Runtime & Package Manager** | [Bun](https://bun.sh/) | Workspaces (`apps/*`, `packages/*`) | Fast TypeScript execution, `.env` loading, and workspace linking |
| **Language** | TypeScript | `^7.0.2` (`ES2022`, `ESNext`, `Bundler`, `strict: true`) | End-to-end static type safety & `tsc --noEmit` checking |
| **Bundler** | [tsdown](https://tsdown.dev/) | `^0.23.8` (powered by `rolldown`) | ESM bundling, `.d.ts` declaration emit, and sourcemaps (`node20`) |
| **Formatting & Linting** | [Oxc](https://oxc.rs/) (`oxfmt`, `oxlint`) | `oxfmt` (`^0.81.0`), `oxlint` (`^1.96.0`) | Fast workspace formatting (`.oxfmtrc.json`) and strict linting (`.oxlintrc.json`) |
| **Validation & Contracts** | Zod | `^4.4.3` (`core`), `^4.6.7` (`cli`, `local-mcp`) | Runtime input, config, request, and response validation |
| **CLI Framework** | Commander.js | `^15.1.0` | Command parsing, arguments, and help output |
| **MCP SDK** | `@modelcontextprotocol/sdk` | `^1.32.2` | Model Context Protocol server primitives (Stdio & Streamable HTTP) |
| **HTTP Framework** | [Hono](https://hono.dev/) | `^4.13.23` | Lightweight Web Standard HTTP router for `apps/remote-mcp` |
| **Authentication & OAuth** | [Clerk](https://clerk.com/) | `@clerk/backend` (`^3.36.2`), `@clerk/mcp-tools` (`^1.0.0`) | OAuth 2.0 token verification, Protected Resource Metadata, and Dynamic Client Registration (DCR) |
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
- **`src/index.ts`**: Re-exports all schemas, types, and operations under `@vivek-dev-7/omnilink-core`.
- **`package.json` & `tsdown.config.ts`**: Bundled to `dist/` (`esm`, `.d.ts`, sourcemaps) with `zod` externalized, `files: ["dist"]`, `publishConfig.access: "public"`, `pack:dry`, and `prepublishOnly`.

### 2. CLI (`packages/cli`)
- **`src/index.ts`**: Built with `commander`, `zod`, and `@vivek-dev-7/omnilink-core`.
- **`init` Command**: Accepts `--telegram-bot-token <botToken>` and persists it to `~/.config/omnilink/config.json` with `0o600` file permissions.
- **`telegram` Command**: Reads and validates the stored token via `cliConfigSchema` (`getTelegramBotToken()`), executes `sendTelegramMessage`, and prints the typed JSON result (`JSON.stringify(result)`).
- **`package.json` & `tsdown.config.ts`**: Published as `@vivek-dev-7/omnilink` with `bin.omnilink: "./dist/index.js"`, `^0.0.0` core dependency, `publishConfig.access: "public"`, `pack:dry`, and `prepublishOnly`.

### 3. Local MCP Server (`packages/local-mcp`)
- **`src/index.ts`**: Implements the `omnilink-local` MCP server (`@modelcontextprotocol/sdk`) over `StdioServerTransport`.
- Registers the `telegram` tool using `telegramMessageInputSchema.shape` directly from `@vivek-dev-7/omnilink-core` so input validation and tool schemas stay unified.
- Reads `TELEGRAM_BOT_TOKEN` via `getTelegramBotToken()`, delegates execution to `sendTelegramMessage`, and returns both human-readable `content` and typed `structuredContent`.
- **`package.json` & `tsdown.config.ts`**: Configured as `@vivek-dev-7/omnilink-mcp` with `bin.omnilink-mcp: "./dist/index.js"`, `^0.0.0` core dependency, `publishConfig.access: "public"`, `pack:dry`, and `prepublishOnly`.

### 4. Remote MCP Server (`apps/remote-mcp`)
- **`src/index.ts`**: Implements the `omnilink-remote` MCP server using `Hono`, `WebStandardStreamableHTTPServerTransport` (`@modelcontextprotocol/sdk`), `@clerk/backend`, and `@clerk/mcp-tools/server`.
- **OAuth & Dynamic Client Registration (DCR)**:
  - Serves RFC 9728 OAuth Protected Resource Metadata at `GET /.well-known/oauth-protected-resource/:botToken/mcp` using `generateProtectedResourceMetadata` so MCP clients can discover Clerk's authorization server and register dynamically.
  - Enforces Bearer OAuth tokens on `POST /:botToken/mcp` via `clerkClient.authenticateRequest(c.req.raw, { acceptsToken: "oauth_token" })`, returning `401 Unauthorized` with a `WWW-Authenticate: Bearer resource_metadata="..."` challenge when unauthenticated.
- **Stateless MCP Execution**: Creates a per-request `McpServer` bound to the `:botToken` path parameter, registers the `telegram` tool with `telegramMessageInputSchema.shape` from `omnilink-core`, handles the request with `enableJsonResponse: true`, and closes the server in a `finally` block.
- **Reverse-Proxy Support**: Rewrites request `protocol` and `host` from `x-forwarded-proto` and `x-forwarded-host` headers so metadata URLs resolve accurately behind tunnels or proxies.
- **`package.json`**: Configured as `omnilink-remote-mcp` with `@clerk/backend`, `@clerk/mcp-tools`, `@modelcontextprotocol/sdk`, `hono`, and `omnilink-core` (`workspace:*`).

---

## 🚀 Getting Started

1. **Install dependencies** from the repository root:

   ```bash
   bun install
   ```

2. **Configure environment variables** in `.env` at the project root (for Local MCP and Remote MCP):

   ```env
   # Required for Local MCP
   TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here

   # Required for Remote MCP (Clerk OAuth)
   CLERK_PUBLISHABLE_KEY=pk_test_...
   CLERK_SECRET_KEY=sk_test_...
   ```

3. **Initialize the CLI config** (stores your Telegram bot token locally in `~/.config/omnilink/config.json`):

   ```bash
   bun run dev:cli init --telegram-bot-token "<botToken>"
   ```

> [!IMPORTANT]
> Keep `.env` out of version control (already listed in `.gitignore`). Bun loads `.env` automatically when running workspace scripts, while the CLI reads its token from `~/.config/omnilink/config.json`.

---

## 💻 CLI Usage

### Install Globally from npm

```bash
npm install -g @vivek-dev-7/omnilink
```

### 1. Initialize CLI Configuration

Before sending messages, save your Telegram bot token to the local OmniLink config file (`~/.config/omnilink/config.json` with `0o600` permissions):

```bash
# Using the global npm binary
omnilink init --telegram-bot-token "<botToken>"

# Or from the monorepo workspace
bun run dev:cli init --telegram-bot-token "<botToken>"
```

Expected output:

```text
Saved OmniLink CLI config to ~/.config/omnilink/config.json
```

### 2. Send a Telegram Message

```bash
# Using the global npm binary
omnilink telegram "<chatId>" "<message>"

# Or from the monorepo workspace
bun run dev:cli telegram "<chatId>" "<message>"
```

### Example

```bash
bun run dev:cli telegram "5907735177" "This is another CLI message"
```

Expected output:

```json
{"ok":true,"chatId":"5907735177","messageId":6}
```

### Arguments & Options

- `init --telegram-bot-token <botToken>` — Required option to store your Telegram bot token in `~/.config/omnilink/config.json`
- `telegram <chatId> <message>` — Target Telegram chat ID and message text to send

### 🔍 What Happens Under the Hood

```mermaid
sequenceDiagram
    actor User
    participant Bun as Bun Workspace (dev:cli)
    participant CLI as packages/cli (Commander + Zod)
    participant Config as ~/.config/omnilink/config.json
    participant Core as packages/core (omnilink-core)
    participant TG as Telegram Bot API

    User->>Bun: bun run dev:cli init --telegram-bot-token "<botToken>"
    Bun->>CLI: Executes packages/cli/src/index.ts
    CLI->>Config: Writes { telegramBotToken } (mode 0o600)
    CLI-->>User: Saved OmniLink CLI config to <configPath>

    User->>Bun: bun run dev:cli telegram "<chatId>" "<message>"
    Bun->>CLI: Executes packages/cli/src/index.ts
    CLI->>Config: getTelegramBotToken() reads & validates via cliConfigSchema
    Config-->>CLI: Returns telegramBotToken
    CLI->>Core: sendTelegramMessage({ botToken, chatId, message })
    Core->>Core: Validates input & payload with Zod schemas
    Core->>TG: POST /bot<token>/sendMessage
    TG-->>Core: JSON response { ok, result: { message_id } }
    Core->>Core: Validates response & builds TelegramMessageOutput
    Core-->>CLI: Returns { ok: true, chatId, messageId }
    CLI-->>User: Prints JSON.stringify(result)
```

1. **Workspace Script Dispatch**: `bun run dev:cli` resolves to `bun run packages/cli/src/index.ts` in the root `package.json`.
2. **Local Config Initialization (`init`)**: `writeTelegramBotToken()` creates `~/.config/omnilink` recursively if needed and writes `{ "telegramBotToken": "<botToken>" }` to `config.json` with `0o600` (owner-only) permissions.
3. **Token Loading & Schema Validation (`telegram`)**: `getTelegramBotToken()` checks that `~/.config/omnilink/config.json` exists, parses it with `cliConfigSchema` (Zod), and throws a clear error prompting `omnilink init` if missing.
4. **Core Delegation**: The CLI calls `sendTelegramMessage({ botToken, chatId, message })` imported from `omnilink-core` (`workspace:*`), which validates the payload with `telegramMessageOptionsSchema` and `telegramSendMessageRequestSchema`.
5. **API Request & JSON Output**: `omnilink-core` sends a `POST` request to `https://api.telegram.org/bot<token>/sendMessage` via `fetch`, validates the response with `telegramSendMessageResponseSchema`, and returns `TelegramMessageOutput` for the CLI to print as JSON.

---

## 🔌 Local MCP Server Usage

Start the local MCP server directly over stdio from the repository root:

```bash
bun run dev:local-mcp
```

### MCP Client Configuration

Add `omnilink-local` to any stdio-compatible MCP client (such as Claude Desktop, Cursor, or Antigravity) using either the published npm package or the local workspace:

```json
{
  "mcpServers": {
    "omnilink-local": {
      "command": "npx",
      "args": ["-y", "@vivek-dev-7/omnilink-mcp"],
      "env": {
        "TELEGRAM_BOT_TOKEN": "your_telegram_bot_token_here"
      }
    }
  }
}
```

Or run directly from the monorepo workspace:

```json
{
  "mcpServers": {
    "omnilink-local": {
      "command": "bun",
      "args": ["run", "dev:local-mcp"],
      "cwd": "/path/to/omni-link",
      "env": {
        "TELEGRAM_BOT_TOKEN": "your_telegram_bot_token_here"
      }
    }
  }
}
```

### Available Tool: `telegram`

- **Description**: Send a Telegram message.
- **Input Schema** (from `telegramMessageInputSchema.shape`):
  - `chatId` (`string`, required) — Target Telegram chat ID
  - `message` (`string`, required) — Message text to send
- **Output**:
  - `content`: `Sent Telegram message <messageId> to chat <chatId>`
  - `structuredContent`: `{ ok: true, messageId: number, chatId: string }`

### 🔍 How Local MCP Works Under the Hood

```mermaid
sequenceDiagram
    actor Client as MCP Client (IDE / Agent)
    participant Bun as Bun Workspace (dev:local-mcp)
    participant MCP as packages/local-mcp (McpServer)
    participant Core as packages/core (omnilink-core)
    participant TG as Telegram Bot API

    Client->>Bun: Spawns bun run dev:local-mcp
    Bun->>MCP: Runs packages/local-mcp/src/index.ts
    MCP->>Client: Connects StdioServerTransport (JSON-RPC 2.0)
    Client->>MCP: initialize + tools/list
    MCP-->>Client: Exposes telegram tool (telegramMessageInputSchema.shape)
    Client->>MCP: tools/call telegram { chatId, message }
    MCP->>MCP: getTelegramBotToken() checks TELEGRAM_BOT_TOKEN
    MCP->>Core: sendTelegramMessage({ ...input, botToken })
    Core->>Core: Validates payload with Zod schemas
    Core->>TG: POST /bot<token>/sendMessage
    TG-->>Core: JSON response { ok, result: { message_id } }
    Core-->>MCP: Returns { ok: true, chatId, messageId }
    MCP-->>Client: Returns text content + structuredContent
```

1. **Stdio Transport Startup**: `bun run dev:local-mcp` executes `packages/local-mcp/src/index.ts`, which creates an `McpServer` (`omnilink-local`) and connects it to `StdioServerTransport` for JSON-RPC 2.0 communication over `stdin` and `stdout`.
2. **Schema-Driven Tool Registration**: The `telegram` tool reuses `telegramMessageInputSchema.shape` from `omnilink-core`, guaranteeing the MCP tool contract matches the CLI and core validation without duplication.
3. **Token Guard**: When `tools/call` invokes `telegram`, `getTelegramBotToken()` verifies `TELEGRAM_BOT_TOKEN` is set in the MCP process environment and throws a clear configuration error if missing.
4. **Shared Core Execution**: The handler calls `sendTelegramMessage({ ...input, botToken })` from `omnilink-core`, which validates the request, posts to the Telegram Bot API, and validates the response.
5. **Dual Output Format**: The server returns both a human-readable `content` text block for LLM context and a typed `structuredContent` object for structured tool consumers.

---

## 🌐 Remote MCP Server Usage

Start the remote Streamable HTTP MCP server from the repository root:

```bash
bun run dev:remote-mcp
```

By default, the server listens on port `3000` (override with `PORT=<port>`).

### Endpoints

- **Protected Resource Metadata**: `GET http://localhost:3000/.well-known/oauth-protected-resource/<TELEGRAM_BOT_TOKEN>/mcp`
- **MCP Transport (OAuth Protected)**: `POST http://localhost:3000/<TELEGRAM_BOT_TOKEN>/mcp`

### Remote MCP Client Configuration

Point any Streamable HTTP-compatible MCP client with OAuth + Dynamic Client Registration support to the server URL with your Telegram bot token in the path:

```json
{
  "mcpServers": {
    "omnilink-remote": {
      "url": "http://localhost:3000/<your_telegram_bot_token>/mcp"
    }
  }
}
```

When the client connects without a token, the server responds with `401 Unauthorized` and a `WWW-Authenticate` header pointing to `/.well-known/oauth-protected-resource/<botToken>/mcp`, allowing the client to discover Clerk and complete OAuth + Dynamic Client Registration automatically.

### 🔍 How Remote MCP Works Under the Hood

```mermaid
sequenceDiagram
    actor Client as Remote MCP Client
    participant Hono as Hono HTTP Server (apps/remote-mcp)
    participant Clerk as Clerk OAuth (DCR + Auth)
    participant Transport as WebStandardStreamableHTTPServerTransport
    participant MCP as McpServer (omnilink-remote)
    participant Core as packages/core (omnilink-core)
    participant TG as Telegram Bot API

    Client->>Hono: POST /:botToken/mcp (no Bearer token)
    Hono-->>Client: 401 + WWW-Authenticate (resource_metadata URL)
    Client->>Hono: GET /.well-known/oauth-protected-resource/:botToken/mcp
    Hono-->>Client: Clerk Protected Resource Metadata (generateProtectedResourceMetadata)
    Client->>Clerk: Dynamic Client Registration + OAuth Authorization Flow
    Clerk-->>Client: OAuth Access Token (Bearer)
    Client->>Hono: POST /:botToken/mcp (Authorization: Bearer <oauth_token>)
    Hono->>Clerk: clerkClient.authenticateRequest(..., { acceptsToken: "oauth_token" })
    Clerk-->>Hono: Authenticated requestState
    Hono->>MCP: createServer(botToken) registers telegram tool
    Hono->>Transport: Stateless transport (enableJsonResponse: true)
    MCP->>Transport: server.connect(transport)
    Transport->>Core: sendTelegramMessage({ ...input, botToken })
    Core->>Core: Validates payload with Zod schemas
    Core->>TG: POST /bot<token>/sendMessage
    TG-->>Core: JSON response { ok, result: { message_id } }
    Core-->>Transport: Returns { ok: true, chatId, messageId }
    Transport-->>Client: HTTP JSON-RPC response (content + structuredContent)
    Hono->>MCP: finally { await server.close() }
```

1. **HTTP Server & Proxy Header Normalization**: `bun run dev:remote-mcp` runs `apps/remote-mcp/src/index.ts` on `process.env.PORT ?? 3000`. The `fetch` wrapper normalizes `x-forwarded-proto` and `x-forwarded-host` so OAuth metadata URLs work seamlessly behind reverse proxies and tunnels.
2. **OAuth Discovery & Dynamic Client Registration**: Unauthenticated requests to `POST /:botToken/mcp` receive `401 Unauthorized` with `WWW-Authenticate: Bearer resource_metadata="..."`. Clients fetch `GET /.well-known/oauth-protected-resource/:botToken/mcp` (powered by `generateProtectedResourceMetadata` from `@clerk/mcp-tools/server`) to discover Clerk and perform Dynamic Client Registration.
3. **Bearer OAuth Verification**: Authenticated requests are verified via `clerkClient.authenticateRequest(c.req.raw, { acceptsToken: "oauth_token" })` from `@clerk/backend`.
4. **Per-Request Server & Core Execution**: `createServer(botToken)` instantiates a fresh `McpServer` (`omnilink-remote`) with `telegramMessageInputSchema.shape`, connects `WebStandardStreamableHTTPServerTransport` (`sessionIdGenerator: undefined`, `enableJsonResponse: true`), and delegates `telegram` calls to `sendTelegramMessage({ ...input, botToken })` in `omnilink-core`.
5. **Stateless Cleanup**: A `finally` block runs `await server.close()` after every request so no per-request server state leaks across calls.

---

## 🧹 Formatting, Linting & Typechecking

OmniLink enforces consistent code style, static analysis, and strict TypeScript typechecking across the entire monorepo using **Oxc** (`oxfmt` + `oxlint`) and `tsc`:

| Check | Command | Underlying Tool | Configuration |
| :--- | :--- | :--- | :--- |
| **Format Write** | `bun run format` | `oxfmt . --write` | `.oxfmtrc.json` (`ignorePatterns: ["bun.lock"]`) |
| **Format Check** | `bun run format:check` | `oxfmt . --check` | `.oxfmtrc.json` |
| **Lint** | `bun run lint` | `oxlint . --deny-warnings` | `.oxlintrc.json` (`typescript`, `unicorn`, `oxc`; `correctness: error`, `suspicious: warn`) |
| **Lint Fix** | `bun run lint:fix` | `oxlint . --fix` | `.oxlintrc.json` |
| **Typecheck** | `bun run typecheck` | `tsc --noEmit` | `tsconfig.json` (`strict: true`) |

```bash
bun run format:check
bun run lint
bun run typecheck
```

---

## 📦 Building & Publishing

Packages are scoped under the **`@vivek-dev-7`** npm organization and bundled with **`tsdown`** (powered by `rolldown`) targeting `node20` ESM output with `.d.ts` type declarations and sourcemaps in each package's `dist/` directory.

| Script | Package | Output Artifacts (`dist/`) | Externalized Dependencies (`neverBundle`) |
| :--- | :--- | :--- | :--- |
| `bun run build:core` | `@vivek-dev-7/omnilink-core` | `index.js`, `index.js.map`, `index.d.ts` | `zod` |
| `bun run build:cli` | `@vivek-dev-7/omnilink` | `index.js`, `index.js.map`, `index.d.ts` | `@vivek-dev-7/omnilink-core`, `commander`, `zod` |
| `bun run build:local-mcp` | `@vivek-dev-7/omnilink-mcp` | `index.js`, `index.js.map`, `index.d.ts` | `@vivek-dev-7/omnilink-core`, `@modelcontextprotocol/sdk`, `zod` |

```bash
bun run build:core
bun run build:cli
bun run build:local-mcp
```

### Publishing to npm

Each publishable package (`packages/core`, `packages/cli`, `packages/local-mcp`) includes:
- `files: ["dist"]` and `publishConfig: { "access": "public" }`
- `prepublishOnly: "bun run build"` to ensure `dist/` is freshly built before publishing
- `pack:dry: "bun run build && bun pm pack --dry-run"` to inspect tarball contents before release
- Semver dependency `"^0.0.0"` on `@vivek-dev-7/omnilink-core` (instead of `workspace:*`) for full `npm install` compatibility

```bash
# Dry-run tarball inspection inside a package
bun run pack:dry

# Publish publicly to npm (with 2FA enabled on npm)
npm publish --access public
```

---

## 🤖 AI Agent Skills

OmniLink provides open-standard agent skills under `skills/` compatible with the **Skills CLI** (`npx skills`) and AI coding agents:

| Skill | Path | Purpose |
| :--- | :--- | :--- |
| `omnilink-telegram` | `skills/omnilink-telegram/SKILL.md` | Send Telegram messages via OmniLink MCP (`telegram` tool) or `@vivek-dev-7/omnilink` CLI |
| `omnilink-setup` | `skills/omnilink-setup/SKILL.md` | Configure OmniLink CLI, Local MCP, and Remote MCP (Clerk OAuth + DCR) |

### Install Skills

```bash
# Install all OmniLink skills from GitHub
npx skills add Vivek-736/OmniLink

# Or install globally for all agents without prompts
npx skills add Vivek-736/OmniLink -g -y
```

---

## 📁 Project Structure

```text
omni-link/
├── .oxfmtrc.json             # oxfmt formatting configuration
├── .oxlintrc.json            # oxlint rules & plugins (typescript, unicorn, oxc)
├── logo.svg                  # OmniLink brand mark (indigo-to-purple gradient)
├── package.json              # Bun root & scripts (dev:*, build:*, format, lint, typecheck)
├── tsconfig.json             # Strict ES2022 / Bundler TypeScript config
├── README.md
├── apps/
│   └── remote-mcp/           # omnilink-remote-mcp: Hono Streamable HTTP MCP server
│       ├── package.json
│       └── src/
│           └── index.ts
└── packages/
    ├── core/                 # @vivek-dev-7/omnilink-core: Zod schemas & shared operations
    │   ├── package.json
    │   ├── tsdown.config.ts
    │   └── src/
    │       ├── index.ts
    │       ├── operations.ts
    │       └── schemas.ts
    ├── cli/                  # @vivek-dev-7/omnilink: Commander CLI entrypoint
    │   ├── package.json
    │   ├── tsdown.config.ts
    │   └── src/
    │       └── index.ts
    └── local-mcp/            # @vivek-dev-7/omnilink-mcp: Local stdio MCP server
        ├── package.json
        ├── tsdown.config.ts
        └── src/
            └── index.ts
└── skills/                   # Open agent skills (npx skills add Vivek-736/OmniLink)
    ├── omnilink-setup/
    │   └── SKILL.md
    └── omnilink-telegram/
        └── SKILL.md
```

---

## ⚙️ Environment Variables Reference

| Variable | Used By | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `TELEGRAM_BOT_TOKEN` | Local MCP | Yes (for Local MCP) | — | Bot token issued by Telegram BotFather; CLI stores this via `init` in `~/.config/omnilink/config.json`, and Remote MCP receives it per request via `/:botToken/mcp` |
| `CLERK_PUBLISHABLE_KEY` | Remote MCP | Yes (for Remote MCP) | — | Clerk publishable key used to generate OAuth Protected Resource Metadata |
| `CLERK_SECRET_KEY` | Remote MCP | Yes (for Remote MCP) | — | Clerk secret key used to verify incoming OAuth Bearer tokens |
| `PORT` | Remote MCP | No | `3000` | HTTP port bound by the Hono server in `apps/remote-mcp` |

---

## 🛠️ Extending OmniLink

Because every delivery surface imports directly from `omnilink-core`, adding a new capability follows a predictable four-step workflow:

1. **Define Contracts** — Add Zod input, request, response, and output schemas in `packages/core/src/schemas.ts`.
2. **Implement Operation** — Add the validated operation in `packages/core/src/operations.ts` and re-export it from `packages/core/src/index.ts`.
3. **Expose via CLI** — Register a new `commander` subcommand in `packages/cli/src/index.ts`.
4. **Expose via MCP** — Register the tool with `server.registerTool(...)` in both `packages/local-mcp/src/index.ts` and `apps/remote-mcp/src/index.ts` reusing the core Zod `.shape`.

<details>
<summary><strong>📦 Shared Core Output Contract (TelegramMessageOutput)</strong></summary>

```json
{
  "ok": true,
  "messageId": 7,
  "chatId": "5907735177"
}
```

- Validated at runtime by `telegramMessageOutputSchema` in `packages/core/src/schemas.ts`.
- Returned directly to the CLI and exposed as `structuredContent` on both Local and Remote MCP servers.

</details>

---

## 🗺️ Roadmap

- [x] **Monorepo Foundation** — Bun workspaces (`apps/*`, `packages/*`) with strict TypeScript
- [x] **Shared Core (`@vivek-dev-7/omnilink-core`)** — Zod validation contracts and `sendTelegramMessage`
- [x] **CLI (`@vivek-dev-7/omnilink`)** — Commander-based terminal interface
- [x] **Local MCP (`@vivek-dev-7/omnilink-mcp`)** — Stdio MCP server for local AI clients
- [x] **Remote MCP (`omnilink-remote-mcp`)** — Hono Streamable HTTP server with Clerk OAuth
- [x] **Formatting, Linting & Typechecking** — `oxfmt`, `oxlint --deny-warnings`, and `tsc --noEmit`
- [x] **Package Bundling & npm Scoping** — `@vivek-dev-7/*` packages bundled with `tsdown`
- [x] **npm Publishing** — Public `@vivek-dev-7/*` packages with `dist/` exports.`
- [x] **AI Agent Skills** — `omnilink-telegram` and `omnilink-setup` skills under `skills/`

> [!NOTE]
> Contributions and new integrations are welcome - start in `packages/core` so CLI and MCP surface stays in sync.

---

<div align="center">

Engraved with passion by [Vivek](https://github.com/Vivek-736)

<a href="https://github.com/Vivek-736">
  <img 
    src="https://img.shields.io/badge/GitHub-Vivek--736-181717?style=for-the-badge&logo=github&logoColor=white" 
    alt="Vivek on GitHub" 
  />
</a>

</div>