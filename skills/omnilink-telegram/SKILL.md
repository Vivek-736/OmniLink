---
name: omnilink-telegram
description: Send Telegram messages using OmniLink via the @vivek-dev-7/omnilink CLI or MCP tools (omnilink-local / omnilink-remote). Use when the user asks to send a Telegram message, notification, or alert through OmniLink.
---

# OmniLink Telegram

Send Telegram messages from a single source of truth (`@vivek-dev-7/omnilink-core`) using either an active OmniLink MCP server or the `@vivek-dev-7/omnilink` CLI.

## Required Inputs

- `chatId` (`string`): Target Telegram chat ID (e.g. `"5907735177"`).
- `message` (`string`): Non-empty message text to send.

## Execution Priority

### 1. Prefer OmniLink MCP Tool (when connected)

If `omnilink-local` or `omnilink-remote` is available in your MCP tools, call the `telegram` tool directly:

```json
{
  "chatId": "<chatId>",
  "message": "<message>"
}
```

- **Local MCP (`@vivek-dev-7/omnilink-mcp`)**: Reads `TELEGRAM_BOT_TOKEN` from the MCP server environment.
- **Remote MCP (`omnilink-remote-mcp`)**: Uses the `:botToken` path parameter and verifies Clerk OAuth Bearer authentication.
- **Expected Result**: Returns `Sent Telegram message <messageId> to chat <chatId>` along with `structuredContent`:
  ```json
  {
    "ok": true,
    "messageId": 7,
    "chatId": "5907735177"
  }
  ```

### 2. Fallback to OmniLink CLI

If no OmniLink MCP server is connected, run the CLI:

```bash
# If @vivek-dev-7/omnilink is installed globally:
omnilink telegram "<chatId>" "<message>"

# Or inside the OmniLink monorepo:
bun run dev:cli telegram "<chatId>" "<message>"
```

If the CLI reports `Telegram bot token is required. Run \`omnilink init\`.`, prompt the user for their bot token (never invent or hardcode one) and initialize:

```bash
omnilink init --telegram-bot-token "<botToken>"
```

This stores the token in `~/.config/omnilink/config.json` with `0o600` permissions.

## Error Handling

- **Missing token**: Direct the user to run `omnilink init --telegram-bot-token "<botToken>"` (for CLI) or set `TELEGRAM_BOT_TOKEN` in their MCP client `env` (for Local MCP).
- **Telegram API error**: Report the exact error message returned by `sendTelegramMessage` (e.g., invalid chat ID or unauthorized bot token) without retrying blindly.
