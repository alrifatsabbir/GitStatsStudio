const GRAPHQL_URL = "https://api.github.com/graphql";
const REST_URL = "https://api.github.com";

const INCLUDE_PRIVATE = (process.env.INCLUDE_PRIVATE === "1" || process.env.INCLUDE_PRIVATE === "true");

function headers() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is not set in the environment");
  return {
    Authorization: `bearer ${token}`,
    "Content-Type": "application/json",
    "User-Agent": "github-stats-server",
  };
}

async function graphql(query, variables) {
  const res = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) {
    throw new Error(`GitHub GraphQL error: ${res.status} ${await res.text()}`);
  }
  const json = await res.json();
  if (json.errors) {
    const msg = json.errors.map(e => e.message).join(", ");
    throw new Error(msg);
  }
  return json.data;
}

async function rest(path) {
  const res = await fetch(`${REST_URL}${path}`, { headers: headers() });
  if (!res.ok) {
    throw new Error(`GitHub REST error: ${res.status} ${await res.text()}`);
  }
  return res.json();
}

// ---- Profile stats card: stars, commits, PRs, issues, contributed repos ----
async function getProfileStats(username) {
  const query = `
    query ($login: String!) {
      user(login: $login) {
        name
        login
        contributionsCollection {
          totalCommitContributions
          restrictedContributionsCount
        }
        repositoriesContributedTo(first: 1, contributionTypes: [COMMIT, ISSUE, PULL_REQUEST, REPOSITORY]) {
          totalCount
        }
        pullRequests(first: 1) { totalCount }
        issues(first: 1) { totalCount }
        followers(first: 1) { totalCount }
        repositories(first: 100, ownerAffiliations: OWNER, isFork: false${INCLUDE_PRIVATE ? '' : ', privacy: PUBLIC'}) {
          totalCount
          nodes { stargazerCount }
        }
      }
    }
  `;
  const data = await graphql(query, { login: username });
  const user = data.user;
  if (!user) throw new Error(`User '${username}' not found on GitHub`);

  const totalStars = user.repositories.nodes.reduce((sum, r) => sum + r.stargazerCount, 0);
  const totalCommits =
    user.contributionsCollection.totalCommitContributions +
    user.contributionsCollection.restrictedContributionsCount;

  return {
    name: user.name || user.login,
    stars: totalStars,
    commits: totalCommits,
    prs: user.pullRequests.totalCount,
    issues: user.issues.totalCount,
    contributedTo: user.repositoriesContributedTo.totalCount,
    followers: user.followers.totalCount,
    repos: user.repositories.totalCount,
  };
}

// ---- Top languages card ----
async function getTopLanguages(username, excludeRepos = []) {
  const query = `
    query ($login: String!, $after: String) {
      user(login: $login) {
        repositories(first: 100, after: $after, ownerAffiliations: OWNER, isFork: false${INCLUDE_PRIVATE ? '' : ', privacy: PUBLIC'}) {
          pageInfo { hasNextPage endCursor }
          nodes {
            name
            languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
              edges {
                size
                node { name color }
              }
            }
          }
        }
      }
    }
  `;

  const sizes = {}; // name -> { size, color }
  let after = null;
  let hasNextPage = true;

  while (hasNextPage) {
    const data = await graphql(query, { login: username, after });
    if (!data || !data.user) throw new Error(`User '${username}' not found on GitHub`);
    const repoConn = data.user.repositories;
    for (const repo of repoConn.nodes) {
      if (excludeRepos.includes(repo.name)) continue;
      for (const edge of repo.languages.edges) {
        const name = edge.node.name;
        if (!sizes[name]) sizes[name] = { size: 0, color: edge.node.color || "#858585" };
        sizes[name].size += edge.size;
      }
    }
    hasNextPage = repoConn.pageInfo.hasNextPage;
    after = repoConn.pageInfo.endCursor;
  }

  const total = Object.values(sizes).reduce((sum, l) => sum + l.size, 0) || 1;
  return Object.entries(sizes)
    .map(([name, { size, color }]) => ({ name, color, percent: (size / total) * 100 }))
    .sort((a, b) => b.percent - a.percent)
    .slice(0, 6);
}

// ---- Top repos (by stars) ----
async function getTopRepos(username, limit = 6) {
  const query = `
    query ($login: String!, $after: String) {
      user(login: $login) {
        repositories(first: 100, after: $after, ownerAffiliations: OWNER, isFork: false${INCLUDE_PRIVATE ? '' : ', privacy: PUBLIC'}) {
          pageInfo { hasNextPage endCursor }
          nodes { name stargazerCount description primaryLanguage { name color } url }
        }
      }
    }
  `;

  const repos = [];
  let after = null;
  let hasNextPage = true;
  while (hasNextPage) {
    const data = await graphql(query, { login: username, after });
    if (!data || !data.user) throw new Error(`User '${username}' not found on GitHub`);
    const repoConn = data.user.repositories;
    for (const r of repoConn.nodes) {
      repos.push(r);
    }
    hasNextPage = repoConn.pageInfo.hasNextPage;
    after = repoConn.pageInfo.endCursor;
  }

  return repos
    .sort((a, b) => b.stargazerCount - a.stargazerCount)
    .slice(0, limit)
    .map((r) => ({ name: r.name, stars: r.stargazerCount, description: r.description, language: r.primaryLanguage, url: r.url }));
}

// ---- Streak card ----
async function getStreakStats(username) {
  const query = `
    query ($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            weeks {
              contributionDays { date contributionCount }
            }
          }
        }
        createdAt
      }
    }
  `;
  const data = await graphql(query, { login: username });
  const user = data.user;
  if (!user) throw new Error(`User '${username}' not found on GitHub`);

  const days = user.contributionsCollection.contributionCalendar.weeks
    .flatMap((w) => w.contributionDays)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  let totalContributions = 0;
  let longestStreak = 0;
  let longestStreakRange = null;
  let currentStreak = 0;
  let currentStreakStart = null;
  let runStart = null;

  for (const day of days) {
    totalContributions += day.contributionCount;
    if (day.contributionCount > 0) {
      if (!runStart) runStart = day.date;
    } else {
      if (runStart) {
        const runLength = daysBetween(runStart, prevDate(day.date));
        if (runLength > longestStreak) {
          longestStreak = runLength;
          longestStreakRange = { start: runStart, end: prevDate(day.date) };
        }
      }
      runStart = null;
    }
  }
  if (runStart) {
    const lastDate = days[days.length - 1].date;
    const runLength = daysBetween(runStart, lastDate);
    if (runLength > longestStreak) {
      longestStreak = runLength;
      longestStreakRange = { start: runStart, end: lastDate };
    }
  }

  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].contributionCount > 0) {
      currentStreak++;
      currentStreakStart = days[i].date;
    } else {
      if (i === days.length - 1) continue;
      break;
    }
  }

  return {
    totalContributions,
    currentStreak,
    currentStreakStart,
    currentStreakEnd: days[days.length - 1]?.date,
    longestStreak,
    longestStreakRange,
    firstContributionYear: new Date(user.createdAt).getFullYear(),
  };
}

function daysBetween(a, b) {
  return Math.round((new Date(b) - new Date(a)) / 86400000) + 1;
}
function prevDate(dateStr) {
  const d = new Date(dateStr);
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

// ---- Pinned / single repo card with intelligent user top-repo & maintainer fallback ----
async function getRepo(owner, repoName) {
  const query = `
    query ($owner: String!, $name: String!) {
      repository(owner: $owner, name: $name) {
        name
        description
        stargazerCount
        forkCount
        primaryLanguage { name color }
      }
    }
  `;

  if (repoName) {
    try {
      const data = await graphql(query, { owner, name: repoName });
      if (data && data.repository) return data.repository;
    } catch (err) {
      // Ignore initial error and proceed to fallbacks
    }
  }

  // Fallback Step 1: Search user's own repos (exact case-insensitive match or top repo)
  try {
    const userRepos = await getTopRepos(owner, 50);
    if (userRepos && userRepos.length > 0) {
      if (repoName) {
        const match = userRepos.find((r) => r.name.toLowerCase() === String(repoName).toLowerCase());
        if (match) {
          return {
            name: match.name,
            description: match.description,
            stargazerCount: match.stars,
            forkCount: 0,
            primaryLanguage: match.language,
          };
        }
      }
      // If requested repo not found, use user's own top repo as fallback!
      const topRepo = userRepos[0];
      return {
        name: topRepo.name,
        description: topRepo.description,
        stargazerCount: topRepo.stars,
        forkCount: 0,
        primaryLanguage: topRepo.language,
      };
    }
  } catch (userFallbackErr) {
    // Ignore user fallback error
  }

  // Fallback Step 2: Final fallback to maintainer repo if user has no repos / error
  try {
    const maintainerData = await graphql(query, { owner: 'alrifatsabbir', name: 'GitStatsStudio' });
    if (maintainerData && maintainerData.repository) return maintainerData.repository;
  } catch (maintainerErr) {
    // Ignore maintainer fallback error
  }

  throw new Error(`Repository '${repoName || 'pinned'}' not found for user '${owner}'`);
}

export { getProfileStats, getTopLanguages, getStreakStats, getRepo, getTopRepos };
