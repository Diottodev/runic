# Runic

Search a collection of skills from your editor and load the instructions for one task at a time. The catalog on this branch contains 359 skills across 17 domains.

[Browse the catalog](https://runic.nicodiotto.work/) · [Explore the MCP server](src/index.ts) · [See the integration tests](tests/catalog.test.ts)

For example, ask your assistant to search for `code-review`. The server returns a ranked list. Pick a name to load the full instructions without adding the rest of the catalog to the conversation.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![npm](https://img.shields.io/npm/v/@diottodev/runic)](https://www.npmjs.com/package/@diottodev/runic)
[![Skills](https://img.shields.io/badge/skills-359-0e7490)](.)
[![Domains](https://img.shields.io/badge/domains-17-155e75)](.)
[![GitHub](https://img.shields.io/badge/GitHub-Diottodev-161b22?logo=github)](https://github.com/Diottodev/runic)

---

## Installation

Runic supports two distribution channels: **MCP protocol** (recommended — works in all 5 IDEs with zero config) and **native IDE plugin** (VS Code Marketplace / JetBrains Marketplace).

---

### via MCP

MCP (Model Context Protocol) is a standard supported by all major AI-enabled IDEs. One config, five IDEs.

#### Claude Code

```bash
claude mcp add --npm @diottodev/runic
```

#### Cursor

Add to `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (global):

```json
{
  "mcpServers": {
    "runic": {
      "command": "npx",
      "args": ["-y", "@diottodev/runic"]
    }
  }
}
```

Restart Cursor after saving.

#### Windsurf

Add to `~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "runic": {
      "command": "npx",
      "args": ["-y", "@diottodev/runic"]
    }
  }
}
```

Or open Windsurf → Settings → Cascade → MCP Servers.

#### VS Code

Add to `.vscode/mcp.json`:

```json
{
  "servers": {
    "runic": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@diottodev/runic"]
    }
  }
}
```

Requires VS Code with Copilot, Continue, or another MCP-compatible extension.

#### JetBrains

Add to `~/.config/JetBrains/mcp.json`:

```json
{
  "servers": {
    "runic": {
      "command": "npx",
      "args": ["-y", "@diottodev/runic"]
    }
  }
}
```

Or open Settings → Tools → AI Assistant → MCP Servers. Requires JetBrains AI Assistant 2024+.

> **Requirement:** Node.js ≥ 18 — run `node --version` to verify.

---

### via Plugin

Install Runic as a native IDE extension — no JSON config needed.

#### VS Code / Cursor

```bash
# VS Code
code --install-extension runic.skills

# Cursor
cursor --install-extension runic.skills
```

Or search **"Runic Skills"** in the Extensions panel (`Ctrl+Shift+X`).

#### JetBrains

Open any JetBrains IDE (IntelliJ IDEA, WebStorm, PyCharm, GoLand...) →  
**Settings → Plugins → Marketplace** → search **"Runic"** → Install → Restart.

---

## How it Works

### MCP distribution

The `@diottodev/runic` package starts a [Model Context Protocol](https://modelcontextprotocol.io) server over stdio. The server indexes local `SKILL.md` files and exposes a small set of tools.

| Tool | Example input | Result |
| --- | --- | --- |
| `runic-list` | `{"domain":"engineering"}` | Skill names in one domain |
| `runic-search` | `{"query":"code-review","limit":3}` | Ranked names and descriptions |
| `runic-get-skill` | `{"name":"code-review"}` | The selected instructions |

To check the local catalog with Node.js 22, run `npm ci` followed by `npm test` at the repository root. The tests launch the server, connect an MCP client and check search, lookup, filtering and missing names.

**To publish / update on npm:**

```bash
npm run build
npm publish
```

### VS Code / Cursor plugin distribution

The extension (`packages/vscode-extension/`) wraps the MCP server and registers VS Code commands and context menu entries. Skills are accessible via the Command Palette (`Ctrl+Shift+P → Runic: ...`) and activate automatically via `onLanguage` / `onFileSystem` triggers.

**To build and publish:**

```bash
cd packages/vscode-extension
npm install
npx vsce package          # builds runic-skills-x.x.x.vsix
npx vsce publish          # requires PAT from marketplace.visualstudio.com
```

### JetBrains plugin distribution

The plugin (`packages/jetbrains-plugin/`) is a Kotlin/Gradle project using the [IntelliJ Platform Plugin SDK](https://plugins.jetbrains.com/docs/intellij/). It integrates with the JetBrains AI Assistant extension point and registers Runic skills as inline actions and tool window entries.

**To build and publish:**

```bash
cd packages/jetbrains-plugin
./gradlew buildPlugin       # outputs build/distributions/runic-*.zip
./gradlew publishPlugin     # requires PUBLISH_TOKEN env var from plugins.jetbrains.com
```

---

## Domains and skills

Use `runic-list` without a filter to see the domains and counts in your installed version. The index skips incomplete entries and duplicate names.

| Area | Directories |
| --- | --- |
| Engineering | `engineering`, `engineering-team`, `superpowers` |
| Research | `research`, `research-ops`, `ai-research`, `ai-security` |
| Products and content | `product`, `marketing`, `content` |
| Operations | `project-management`, `productivity`, `compliance` |
| Business | `business`, `c-level`, `finance`, `commercial` |

## Project structure

- [Server](src/index.ts) loads skills, ranks results and handles MCP requests.
- [Catalog tests](tests/catalog.test.ts) exercise the server over stdio.
- [Web](web/) contains the React catalog.
- [Packages](packages/) contains the editor integrations.
- [Authoring guide](SKILL-AUTHORING-STANDARD.md) covers how to write a skill.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). AI and Dev skills only. PRs target `dev`.

## License

MIT — [Diottodev](https://github.com/Diottodev/runic)
