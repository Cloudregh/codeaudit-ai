// api/analyze.js — Vercel Serverless Function
// Orchestrates: URL parse → GitHub file fetch → Gemini prompt → JSON response

const { GoogleGenerativeAI } = require('@google/generative-ai')

// ─── Helpers ─────────────────────────────────────────────────────────────────

function parseGitHubUrl(url) {
  const cleaned = url.trim().replace(/\.git$/, '').replace(/\/+$/, '')
  const match = cleaned.match(/github\.com\/([^/]+)\/([^/]+)/)
  if (!match) {
    const err = new Error('Please enter a valid GitHub repository URL')
    err.status = 400
    throw err
  }
  return { owner: match[1], repo: match[2] }
}

async function githubFetch(path, token) {
  const headers = { Accept: 'application/vnd.github+json' }
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(`https://api.github.com${path}`, { headers })

  if (res.status === 404) {
    const err = new Error('Repository not found or is private')
    err.status = 400
    throw err
  }
  if (res.status === 403) {
    const err = new Error('GitHub API rate limit reached. Try again in 1 hour.')
    err.status = 429
    throw err
  }
  if (!res.ok) {
    const err = new Error(`GitHub API error: ${res.status}`)
    err.status = 502
    throw err
  }
  return res.json()
}

async function getDefaultBranch(owner, repo, token) {
  const data = await githubFetch(`/repos/${owner}/${repo}`, token)
  return data.default_branch || 'main'
}

async function getFileTree(owner, repo, branch, token) {
  const data = await githubFetch(
    `/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`,
    token
  )
  return data.tree || []
}

async function fetchFileContent(owner, repo, path, token) {
  const data = await githubFetch(
    `/repos/${owner}/${repo}/contents/${encodeURIComponent(path)}`,
    token
  )
  if (!data.content) return ''
  return Buffer.from(data.content, 'base64').toString('utf-8')
}

// ─── File Selection Algorithm ─────────────────────────────────────────────────

const TIER1 = ['README.md', 'package.json', 'requirements.txt', 'go.mod', 'Cargo.toml', 'pyproject.toml']
const TIER2 = ['index.js', 'main.py', 'app.py', 'main.go', 'server.js', 'index.ts', 'main.ts', 'app.js']
const TIER3 = ['.env.example', 'docker-compose.yml', 'Dockerfile']
const SRC_EXTS = ['.js', '.ts', '.py', '.go', '.java', '.rs', '.jsx', '.tsx']
const MAX_FILES = 10
const MAX_CHARS = 80000

async function selectAndFetchFiles(tree, owner, repo, token) {
  const blobs = tree.filter((f) => f.type === 'blob')

  if (blobs.length === 0) {
    const err = new Error('Repository appears to be empty.')
    err.status = 400
    throw err
  }

  const tier1Files = blobs.filter((f) => TIER1.includes(f.path.split('/').pop()))
  const tier2Files = blobs.filter((f) => TIER2.includes(f.path.split('/').pop()))
  const tier3Files = blobs.filter((f) => TIER3.some((t) => f.path.endsWith(t)))

  const prioritized = [...tier1Files, ...tier2Files, ...tier3Files]
  const prioritizedPaths = new Set(prioritized.map((f) => f.path))

  const srcFiles = blobs
    .filter((f) => SRC_EXTS.some((ext) => f.path.endsWith(ext)))
    .filter((f) => !prioritizedPaths.has(f.path))
    .sort((a, b) => (b.size || 0) - (a.size || 0))

  const selected = [...prioritized, ...srcFiles].slice(0, MAX_FILES)

  let totalChars = 0
  const results = []

  for (const file of selected) {
    try {
      let content = await fetchFileContent(owner, repo, file.path, token)
      if (totalChars + content.length > MAX_CHARS) {
        content = content.slice(0, MAX_CHARS - totalChars) + '\n... [truncated]'
      }
      totalChars += content.length
      results.push({ path: file.path, content })
      if (totalChars >= MAX_CHARS) break
    } catch {
      // Skip files that fail to fetch
    }
  }

  return results
}

// ─── Gemini Call ──────────────────────────────────────────────────────────────

async function callGemini(owner, repo, files) {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

  const fileTree = files.map((f) => f.path).join('\n')
  const fileContents = files.map((f) => `=== ${f.path} ===\n${f.content}`).join('\n\n')

  const prompt = `You are an expert senior software engineer performing a code audit.
Analyze the code and return ONLY a valid JSON object — no markdown, no explanation, no preamble, no code fences. Raw JSON only.

REPOSITORY: ${owner}/${repo}

FILE TREE:
${fileTree}

FILE CONTENTS:
${fileContents}

Return this exact JSON structure:
{
  "overview": "2-3 sentence project description",
  "language": "primary programming language",
  "quality_score": 7.4,
  "architecture_summary": "paragraph about code structure",
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "security_flags": [
    { "severity": "high|medium|low", "issue": "description", "file": "filename or null" }
  ],
  "recommendations": [
    { "priority": "high|medium|low", "action": "description" }
  ],
  "generated_readme": "full markdown README string"
}

Scoring rubric for quality_score (0-10):
  10: Production-grade, well-documented, secure, tested
  7-9: Solid code, minor issues
  4-6: Functional but has significant gaps
  1-3: Prototype quality, major issues
  0: Broken or empty`

  const result = await model.generateContent({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 4096,
      responseMimeType: 'application/json',
    },
  })

  const text = result.response.text().trim()

  try {
    return JSON.parse(text)
  } catch {
    const err = new Error('AI analysis failed. Try a different repository.')
    err.status = 500
    throw err
  }
}

// ─── Handler ──────────────────────────────────────────────────────────────────

module.exports = async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { url } = req.body || {}
  if (!url) return res.status(400).json({ error: 'URL is required' })

  try {
    const { owner, repo } = parseGitHubUrl(url)
    const token = process.env.GITHUB_TOKEN || ''

    const branch = await getDefaultBranch(owner, repo, token)
    const tree = await getFileTree(owner, repo, branch, token)
    const files = await selectAndFetchFiles(tree, owner, repo, token)

    const analysis = await callGemini(owner, repo, files)

    return res.status(200).json({
      ...analysis,
      repo_name: `${owner}/${repo}`,
      files_analyzed: files.length,
      analyzed_at: new Date().toISOString(),
    })
  } catch (err) {
    console.error('[analyze]', err)
    return res.status(err.status || 500).json({
      error: err.message || 'Analysis failed',
    })
  }
}
