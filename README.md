# CodeAudit AI

> Instant AI-powered code quality reports for any public GitHub repository.

Built for the **Orion Build Challenge 2026**.

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
```bash
cp .env.example .env
```
Edit `.env` and fill in your keys:
- `GEMINI_API_KEY` — from [Google AI Studio](https://aistudio.google.com/)
- `GITHUB_TOKEN` — from GitHub Settings → Developer Settings → Personal Access Tokens

### 3. Run locally
```bash
npm run dev
```

The frontend runs at `http://localhost:5173`.  
For the backend API you'll need the Vercel CLI:
```bash
npm install -g vercel
vercel dev
```
This starts both frontend and serverless functions at `http://localhost:3000`.

---

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, Vite, Tailwind CSS        |
| Backend   | Node.js, Vercel Serverless          |
| AI Engine | Google Gemini 1.5 Flash             |
| Data      | GitHub REST API v3                  |

---

## Project Structure

```
codeaudit-ai/
  api/
    analyze.js              ← Serverless API endpoint
  src/
    components/
      LandingPage.jsx       ← Hero + URL input
      LoadingState.jsx      ← Animated loading screen
      ResultsDashboard.jsx  ← Full report container
      ScoreRing.jsx         ← SVG quality score ring
      SecurityFlags.jsx     ← Security flag list
      RecommendationList.jsx
      ReadmePreview.jsx     ← README with copy button
    utils/
      githubParser.js       ← URL parsing
      geminiPrompt.js       ← Prompt builder
    App.jsx                 ← State machine (idle/loading/results)
    main.jsx
    index.css
  vercel.json
  package.json
```

---

## Deploy to Vercel

```bash
vercel --prod
```

Add the environment variables in your Vercel project dashboard under **Settings → Environment Variables**.

---

## License

MIT
