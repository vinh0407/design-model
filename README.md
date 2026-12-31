# Design Model

Visual 3-pane workspace for organizing AI providers, custom models, combo fallback ladders, stepped Thinking Effort, SVG brand logos, and multi-CLI/IDE configuration exports.

## Features

- **3-Pane Workspace:** Providers overview, Combo & Model list, and live Model Inspector.
- **Add Model / Provider Dialog:** Quick API Endpoint URL presets (OmniRoute, OFM, FreeLLMAPI, OpenRouter, Hugging Face, OpenAI, Ollama, or custom URL), masked API Key toggle, and model metadata.
- **Combo Ladder & Effort Groups:** Chain fallback models from strongest to fastest (`S → A → B → Fast`) or group into 4 stepped Thinking Effort levels (`Low / Medium / High / XHigh`).
- **20 Vector SVG Brand Logos:** Clean brand logos for Gemini, Claude, OpenAI/Codex, DeepSeek, Qwen, GLM, Kimi, MiniMax, Mistral, Grok, Nvidia/Nemotron, OmniRoute, OFM, FreeLLMAPI, OpenRouter, Hugging Face, Ollama, Thinking, Flash, and Custom.
- **Multi-CLI / IDE Target Export:** Save directly to Antigravity `custom_models.json` or export ready-to-use configs for **OpenCode**, **Codex**, and **Claude Code**.

## Quick Start

```bash
git clone https://github.com/vinh0407/design-model.git
cd design-model
npm start
```

Open `http://127.0.0.1:8888` in your browser.

### Environment Variables

- `PORT` — HTTP port (default: `8888`)
- `HOST` — Bind host (default: `127.0.0.1`)
- `CUSTOM_MODELS_FILE` — Path to `custom_models.json` (default: `~/.gemini/antigravity/custom_models.json`)
