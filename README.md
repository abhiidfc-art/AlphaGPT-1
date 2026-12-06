# AlphaGPT

A polished, full-stack AI chat workspace built with Next.js and a streaming OpenAI-compatible API adapter.

## Features

- Neon glassmorphism interface
- Streaming assistant responses
- Multiple chat threads with local persistence
- Drag-and-drop and attachment support
- Voice dictation
- Copy, retry, and regenerate actions
- Markdown-ready responses
- Configurable themes and model settings
- Docker and Ollama-compatible backend setup

## Run

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

```env
OPENAI_API_KEY=your_api_key
OPENAI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
```

For Ollama, use an OpenAI-compatible proxy or expose Ollama's `/v1` endpoint with `OPENAI_BASE_URL=http://localhost:11434/v1` and set `OPENAI_API_KEY=ollama`.

> A modern Llama model will not fit comfortably in 128 MB of GPU memory. For that hardware, use a hosted model, CPU inference, GPU/CPU offloading, or a tiny quantized model.
