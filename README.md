<p align="center">
  <img src="assets/banner.jpg" alt="ReelLoom AI video clipping studio" width="100%" />
</p>

<h2 align="center">ReelLoom — AI Short-Form Video Studio</h2>

<p align="center">
  Turn long-form videos, podcasts, and stream VODs into vertical 9:16 clips with smart speaker framing, word-synced captions, and built-in editing.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0-blue.svg" alt="License: AGPL-3.0" /></a>
  <a href="docs/handover/09_MASTER_PROJECT_DOCUMENTATION.md"><img src="https://img.shields.io/badge/docs-handover-indigo.svg" alt="Technical Handover Docs" /></a>
  <a href="docs/README.md"><img src="https://img.shields.io/badge/guides-docs%2F-emerald.svg" alt="Documentation" /></a>
</p>

---

**ReelLoom** is an open-source, self-hostable AI video clipping studio. Give it a long video — a YouTube video, a Twitch or Kick VOD/clip, or a local upload — and it transcribes the audio, selects high-impact moments with an LLM, scores them, crops to `9:16` with face tracking, and renders word-synced subtitles and hook titles.

## Features

- **YouTube, Twitch, Kick & local uploads** — paste a link or upload a file directly in the studio.
- **AI clip selection & virality scoring** — uses Gemini, OpenAI, Anthropic, OpenRouter, or local Ollama to pick and score the strongest segments.
- **Structured workflows** — supports `series`, `topic`, `recap`, and `trailer` workflows in addition to highlight clipping.
- **Smart vertical framing** — face-detection tracking keeps speakers centered in `9:16`.
- **Word-synced subtitles & hook titles** — AssemblyAI or local Whisper word-level timestamps with customizable caption styles.
- **Built-in timeline editor** — trim, split, merge, and export clips with platform presets.
- **Direct publishing & analytics** — connect YouTube, TikTok, and Instagram accounts to publish and track performance.
- **MCP server & REST API** — integrate from MCP clients (`mcp/`) or automate via `/docs`.

## Quick Start

You need Docker Desktop, an [AssemblyAI](https://www.assemblyai.com/) API key (or local Whisper), and one LLM provider key (Google, OpenAI, Anthropic, or local Ollama).

Create a `.env` file from `.env.example`:

```env
ASSEMBLY_AI_API_KEY=your_assemblyai_api_key
LLM=google-gla:gemini-3-flash-preview
GOOGLE_API_KEY=your_google_api_key
```

Start the stack:

```bash
docker compose up -d --build
```

Once running:
- **Web Studio**: [http://localhost:3107](http://localhost:3107)
- **Backend API Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **MCP Server**: [http://localhost:9100](http://localhost:9100)

## Documentation

- **Complete Technical & AI Handover Package**: [`docs/handover/09_MASTER_PROJECT_DOCUMENTATION.md`](docs/handover/09_MASTER_PROJECT_DOCUMENTATION.md)
- **General Docs**: [`docs/README.md`](docs/README.md) (`setup.md`, `configuration.md`, `architecture.md`, `api-reference.md`, `development.md`, `troubleshooting.md`)
