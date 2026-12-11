# websites_tool_44

An AI-powered website builder based on the Open Lovable codebase. Create React websites from natural-language prompts, recreate existing websites from URLs, iterate through AI chat, inspect and edit project files, preview the running app, and export your project.

## Core capabilities

- Generate React websites from prompts
- Recreate and re-imagine websites from URLs using Firecrawl
- Chat-driven code edits and iterative generation
- Live sandbox preview with Vite error monitoring
- File explorer and code editing
- Selectable AI models and configurable providers
- Brand-style extraction and design direction
- Package installation in the sandbox
- Download project source as a ZIP

## Requirements

- Node.js 20+
- A Firecrawl API key
- At least one supported AI provider key (AI Gateway, Anthropic, OpenAI, Gemini, or Groq)
- A sandbox provider: Vercel Sandbox (default) or E2B

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` and configure the services you intend to use. Start from `.env.example`.

Required for website scraping:

```env
FIRECRAWL_API_KEY=your_firecrawl_api_key
```

Configure at least one AI provider. The preferred shared option is:

```env
AI_GATEWAY_API_KEY=your_ai_gateway_api_key
```

Or configure one or more individual providers:

```env
ANTHROPIC_API_KEY=your_anthropic_api_key
OPENAI_API_KEY=your_openai_api_key
GEMINI_API_KEY=your_gemini_api_key
GROQ_API_KEY=your_groq_api_key
```

For Vercel Sandbox, configure Vercel authentication (OIDC or token credentials) and keep:

```env
SANDBOX_PROVIDER=vercel
```

For E2B instead:

```env
SANDBOX_PROVIDER=e2b
E2B_API_KEY=your_e2b_api_key
```

Optional fast code application:

```env
MORPH_API_KEY=your_morph_api_key
```

3. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Important

The UI and application code are provided in this repository, but live AI generation, website scraping, and sandbox previews require valid credentials for the corresponding external services. Never commit API keys or `.env.local`.

## License

This project retains the upstream MIT license. See [LICENSE](./LICENSE).
