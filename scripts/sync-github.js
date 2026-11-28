/**
 * Pulls public GitHub data into src/data/github.json so the portfolio can
 * render real repositories and language usage without any runtime API calls.
 *
 * Usage:  npm run sync:github
 * Optional: GITHUB_TOKEN=... npm run sync:github  (higher rate limit)
 */
const fs = require('fs');
const path = require('path');

const USERNAME = process.env.GITHUB_USERNAME || 'abhinaytharu';
const TOKEN = process.env.GITHUB_TOKEN || '';
const API = 'https://api.github.com';
const OUTPUT = path.join(__dirname, '..', 'src', 'data', 'github.json');

async function github(pathname) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'animated-resume-github-sync',
    'X-GitHub-Api-Version': '2022-11-28'
  };
  if (TOKEN) headers.Authorization = `Bearer ${TOKEN}`;

  const response = await fetch(`${API}${pathname}`, { headers });
  if (!response.ok) {
    throw new Error(`GitHub API ${response.status} ${response.statusText} for ${pathname}`);
  }

  const remaining = Number(response.headers.get('x-ratelimit-remaining'));
  if (Number.isFinite(remaining) && remaining <= 5) {
    console.warn(`  ! GitHub rate limit running low: ${remaining} requests left`);
  }

  return response.json();
}

async function main() {
  console.log(`Fetching GitHub data for @${USERNAME}...`);

  const user = await github(`/users/${USERNAME}`);
  const repos = await github(
    `/users/${USERNAME}/repos?per_page=100&sort=updated&type=owner`
  );

  const projects = repos.filter(
    (repo) => !repo.fork && repo.name.toLowerCase() !== USERNAME.toLowerCase()
  );

  const languageByRepo = {};
  const totals = new Map();

  for (const repo of projects) {
    const languages = await github(`/repos/${repo.full_name}/languages`);
    languageByRepo[repo.full_name] = languages;

    for (const [name, bytes] of Object.entries(languages)) {
      const entry = totals.get(name) || { bytes: 0, repoCount: 0 };
      entry.bytes += bytes;
      entry.repoCount += 1;
      totals.set(name, entry);
    }
  }

  const totalBytes = Array.from(totals.values()).reduce((sum, e) => sum + e.bytes, 0);
  const languages = Array.from(totals.entries())
    .map(([name, entry]) => ({
      name,
      bytes: entry.bytes,
      repoCount: entry.repoCount,
      percent: totalBytes ? Number(((entry.bytes / totalBytes) * 100).toFixed(1)) : 0
    }))
    .sort((a, b) => b.bytes - a.bytes);

  const data = {
    username: USERNAME,
    syncedAt: new Date().toISOString(),
    profile: {
      name: user.name || USERNAME,
      bio: user.bio || '',
      avatarUrl: user.avatar_url,
      htmlUrl: user.html_url,
      followers: user.followers,
      publicRepos: user.public_repos
    },
    languages,
    projects: projects.map((repo) => ({
      name: repo.name,
      description: repo.description || '',
      language: repo.language || '',
      languages: Object.keys(languageByRepo[repo.full_name] || {}),
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      url: repo.html_url,
      homepage: repo.homepage || '',
      updatedAt: repo.updated_at,
      topics: repo.topics || []
    }))
  };

  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  fs.writeFileSync(OUTPUT, `${JSON.stringify(data, null, 2)}\n`, 'utf8');

  console.log(`Wrote ${path.relative(process.cwd(), OUTPUT)}`);
  console.log(`  ${data.projects.length} repositories`);
  console.log(`  ${languages.length} languages: ${languages.map((l) => l.name).join(', ')}`);
}

main().catch((error) => {
  console.error(`GitHub sync failed: ${error.message}`);
  process.exitCode = 1;
});
