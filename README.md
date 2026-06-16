<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0D1117,50:1A1F2E,100:0F2027&height=180&section=header&text=CodeAudit%20AI&fontSize=38&fontColor=39FF14&animation=fadeIn&fontAlignY=40" width="100%"/>

### Instant AI-powered code quality reports for any public GitHub repository

![React](https://img.shields.io/badge/React%2018-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Gemini](https://img.shields.io/badge/Google%20Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-39FF14?style=for-the-badge)

</div>

<br/>

## 🔍 About

CodeAudit AI generates instant, AI-powered quality reports for any public GitHub repository. Drop in a repo URL and get back a full breakdown: a quality score, security flags, and actionable recommendations, all in seconds. Built for the **Orion Build Challenge 2026**.

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Node.js, Vercel Serverless |
| AI Engine | Google Gemini 1.5 Flash |
| Data | GitHub REST API v3 |

## 🚀 Quick Start

**1. Install dependencies**

```bash
npm install
```

**2. Set up environment variables**

```bash
cp .env.example .env
```

Fill in your keys in `.env`:
- `GEMINI_API_KEY` — from [Google AI Studio](https://aistudio.google.com/)
- `GITHUB_TOKEN` — from GitHub Settings → Developer Settings → Personal Access Tokens

**3. Run locally**

```bash
npm run dev
```

The frontend runs at `http://localhost:5173`. For the backend API, use the Vercel CLI:

```bash
npm install -g vercel
vercel dev
```

This starts both the frontend and serverless functions at `http://localhost:3000`.

## 📂 Project Structure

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
      ReadmePreview.jsx     ← README preview with copy button
    utils/
      githubParser.js       ← URL parsing
      geminiPrompt.js        ← Prompt builder
    App.jsx                  ← State machine (idle/loading/results)
```

## ☁️ Deploy to Vercel

```bash
vercel --prod
```

Add your environment variables under **Settings → Environment Variables** in your Vercel project dashboard.

## 📄 License

MIT

<br/>

<div align="center">

Crafted by [Emmanuel Agyemang](https://github.com/Cloudregh)

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0F2027,50:1A1F2E,100:0D1117&height=100&section=footer" width="100%"/>

</div>
