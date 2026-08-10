<p align="center">
  <img src="assets/banner.png" alt="Speedline Browser banner" width="100%" />
</p>

<h1 align="center">⚡ Speedline Browser — The AI-Native Browser for Logistics & Shipping</h1>

<p align="center">
  <b>Vessel</b>: a browser built for <b>agents</b>, not just humans. Persistent state, durable
  automation, human-in-the-loop supervision and harness-native MCP integration.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/stack-Electron%20%2B%20TypeScript-47848F?style=for-the-badge&logo=electron&logoColor=white" />
  <img src="https://img.shields.io/badge/runtime-V8%20Chromium-00C7B7?style=for-the-badge" />
  <img src="https://img.shields.io/badge/integration-MCP%20%2F%20opencode.ai-ff71ce?style=for-the-badge" />
  <img src="https://img.shields.io/badge/packaging-Desktop%20%2B%20Flatpak-2496ED?style=for-the-badge" />
  <img src="https://img.shields.io/badge/made%20by-GSXR--404-ff71ce?style=for-the-badge" />
  <img src="https://img.shields.io/badge/license-MIT-yellow?style=for-the-badge" />
</p>

---

## 🧭 What is Speedline Browser?

Most browsers treat automation as a secondary feature and assume a human is the primary
actor. **Speedline Browser (Vessel)** flips that: it is the browser for the *agent*, with
a visible interface that keeps the human in the loop.

Built for **logistics & shipping automation**, it gives long-lived AI agents a reliable
web runtime: durable tabs and task state across sessions, replayable execution history,
and clean human supervision controls — so an agent can work through messy real-world
shipping portals, dashboards and carrier sites without losing its place.

## ✨ Features

- 🤖 **Agent-first runtime** — persistent browser & task state across sessions
- 👁️ **Human in the loop** — lightweight supervision & intervention controls
- 🔌 **Harness-native MCP** — first-class integration with agent harnesses (opencode.ai / OpenClaw-style)
- 🎞️ **Replayable history** — trust, debugging and recovery from execution logs
- 🚢 **Logistics-tuned** — built for carrier portals, freight dashboards & tracking UIs
- 📦 **Multi-platform packaging** — Linux (deb/rpm/AppImage/Flatpak), Windows, macOS

## 🚀 Quick Start

```bash
npm install

# development
npm run dev

# typecheck + quality gates
npm run typecheck

# production build
npm run build

# packages
npm run dist          # linux
npm run dist:win      # windows
npm run dist:mac      # macOS (universal)
```

> Requires Node ≥ 22 and Electron. Flatpak packaging is included under `flatpak/`.

## 📂 Structure

```
speedline-browser/
├── src/                  # Electron main / renderer / preload (electron-vite)
├── bin/                  # CLI launcher
├── docs/                 # architecture · roadmap · MCP · dev guides
├── flatpak/              # Flatpak packaging manifest
├── electron-builder.config.cjs
├── electron.vite.config.ts
└── CONTRIBUTING.md
```

See [docs/architecture.md](docs/architecture.md) for the full stack design and
[docs/agent-roadmap.md](docs/agent-roadmap.md) for where Vessel is heading.

## 🗺️ Roadmap

- [ ] Persistent agent sessions with checkpoint/restore
- [ ] Replayable action timeline UI
- [ ] Long-lived agent harness runtime (OpenClaw-style)
- [ ] Deeper MCP tool surface (navigation, forms, downloads, auth)

## 👾 Meet the Author

**AHMED SABRY — aka GSXR-404** · AI researcher · cybersecurity ninja · freight-tech builder

```
PLAYER 1 — AHMED SABRY (GSXR-404)
CLASS  : AI Researcher / Cybersecurity Ninja
QUIRK  : builds smart logistics, hacks things for good,
         and levels up the web — one repo at a time
XP     : ████████████████░░ always grinding
STATUS : giving browsers a brain, one agent at a time
```

Speedline is my answer to a simple question: *why are browsers built for humans first
and agents second?* The web is getting automated — it deserves a better steering wheel.

> 🌐 [github.com/Sabriigsxr](https://github.com/Sabriigsxr)

## 📄 License

MIT
