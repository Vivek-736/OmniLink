---
name: omnilink-setup
description: Configure and connect OmniLink CLI (@vivek-dev-7/omnilink), Local MCP (@vivek-dev-7/omnilink-mcp), and Remote MCP (Clerk OAuth + DCR). Use when setting up OmniLink for the first time or troubleshooting authentication and MCP client configuration.
---

# OmniLink Setup

Set up OmniLink's CLI, Local MCP server, or Remote MCP server in any developer or AI agent environment.

## 1. CLI Setup (`@vivek-dev-7/omnilink`)

Install globally from npm:

```bash
npm install -g @vivek-dev-7/omnilink
```

Initialize the local configuration (`~/.config/omnilink/config.json`, mode `0o600`):

```bash
omnilink init --telegram-bot-token "<botToken>"
```

Verify by sending a test message:

```bash
omnilink telegram "<chatId>" "Hello from OmniLink"
```

## 2. Local MCP Setup (`@vivek-dev-7/omnilink-mcp`)

Add `omnilink-local` to your MCP client configuration (`mcpServers`):

```json
{
  "mcpServers": {
    "omnilink-local": {
      "command": "npx",
      "args": ["-y", "@vivek-dev-7/omnilink-mcp"],
      "env": {
        "TELEGRAM_BOT_TOKEN": "<botToken>"
      }
    }
  }
}
```

## 3. Remote MCP Setup (`omnilink-remote-mcp`)

For hosted Streamable HTTP access with Clerk OAuth 2.0 and Dynamic Client Registration (DCR):

1. Set environment variables on the server:
   - `CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
   - `PORT` (optional, defaults to `3000`)
2. Start the server from the monorepo root:
   ```bash
   bun run dev:remote-mcp
   ```
3. Point your OAuth-capable MCP client to:
   ```text
   https://<host>/<TELEGRAM_BOT_TOKEN>/mcp
   ```
   Unauthenticated requests receive a `401` with `WWW-Authenticate: Bearer resource_metadata="..."` pointing to `/.well-known/oauth-protected-resource/<TELEGRAM_BOT_TOKEN>/mcp` for automatic Clerk discovery and Dynamic Client Registration.
