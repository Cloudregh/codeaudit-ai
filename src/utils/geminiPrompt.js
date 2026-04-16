/**
 * Builds the structured Gemini prompt from repo metadata and file contents.
 */
export function buildPrompt(owner, repo, files) {
  const fileTree = files.map((f) => f.path).join('\n')

  const fileContents = files
    .map((f) => `=== ${f.path} ===\n${f.content}`)
    .join('\n\n')

  const systemPrompt = `You are an expert senior software engineer performing a code audit.
You will be given a GitHub repository's file tree and key source files.
Analyze the code and return ONLY a valid JSON object — no markdown,
no explanation, no preamble, no code fences. Return raw JSON only.`

  const userPrompt = `REPOSITORY: ${owner}/${repo}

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

  return { systemPrompt, userPrompt }
}
