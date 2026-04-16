/**
 * Parses a GitHub repository URL and returns { owner, repo }.
 * Handles all common GitHub URL formats.
 */
export function parseGitHubUrl(url) {
  const cleaned = url
    .trim()
    .replace(/\.git$/, '')
    .replace(/\/+$/, '')

  const match = cleaned.match(/github\.com\/([^/]+)\/([^/]+)/)
  if (!match) throw new Error('Invalid GitHub URL')

  return { owner: match[1], repo: match[2] }
}

/**
 * Validates that a string looks like a GitHub repo URL.
 */
export function isValidGitHubUrl(url) {
  try {
    parseGitHubUrl(url)
    return true
  } catch {
    return false
  }
}
