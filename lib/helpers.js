import NodeCache from "node-cache";
import fs from "fs";
import path from "path";

const cache = new NodeCache({ stdTTL: Number(process.env.CACHE_TTL || 3600) });

const ENV_WHITELIST = (process.env.WHITELIST || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const INCLUDE_PRIVATE = (process.env.INCLUDE_PRIVATE === "1" || process.env.INCLUDE_PRIVATE === "true");
if (INCLUDE_PRIVATE) {
  console.warn("WARNING: INCLUDE_PRIVATE is enabled — ensure your GITHUB_TOKEN has appropriate scopes.");
}

function isValidUsername(username) {
  if (!username || typeof username !== "string") return false;
  if (username.length < 1 || username.length > 39) return false;
  if (!/^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?$/.test(username)) return false;
  return true;
}

function parseUsersFromContent(content, allowed) {
  const lines = content.split("\n");
  for (const line of lines) {
    const match = line.match(/^[-*]\s*([a-zA-Z0-9-]+)/);
    if (match && match[1]) {
      const name = match[1].trim();
      if (isValidUsername(name)) {
        allowed.add(name.toLowerCase());
      }
    }
  }
}

function getWhitelistedUsers() {
  const allowed = new Set(ENV_WHITELIST.map(u => u.toLowerCase()));

  // Try multiple path strategies for Vercel compatibility
  const baseDirs = [
    process.cwd(),
    path.resolve("."),
    path.join(process.cwd(), ".."),
  ];

  const fileNames = ["USERS.md", "USER.md"];
  let fileFound = false;

  for (const dir of baseDirs) {
    for (const fileName of fileNames) {
      const filePath = path.join(dir, fileName);
      try {
        if (fs.existsSync(filePath)) {
          const content = fs.readFileSync(filePath, "utf-8");
          parseUsersFromContent(content, allowed);
          fileFound = true;
          console.log(`[whitelist] Loaded users from: ${filePath}`);
        }
      } catch (err) {
        // ignore read error for this path
      }
    }
  }

  if (!fileFound) {
    console.warn("[whitelist] USERS.md not found on disk — relying on WHITELIST env var only.");
  }

  console.log(`[whitelist] Total allowed users: ${[...allowed].join(", ")}`);
  return allowed;
}

export function checkAllowed(username) {
  if (!isValidUsername(username)) {
    return { ok: false, message: "Invalid GitHub username" };
  }

  const allowedSet = getWhitelistedUsers();
  
  if (allowedSet.size > 0 && !allowedSet.has(String(username).toLowerCase())) {
    return {
      ok: false,
      message: `Access Restricted: Star this repo & submit a PR to USERS.md to request access.`
    };
  }

  return { ok: true };
}

export async function cached(key, fn) {
  const hit = cache.get(key);
  if (hit) return hit;
  const value = await fn();
  cache.set(key, value);
  return value;
}

export function sendSvg(svg) {
  const headers = {
    "Content-Type": "image/svg+xml",
  };
  if (INCLUDE_PRIVATE) {
    headers["Cache-Control"] = "private, max-age=3600, s-maxage=0";
  } else {
    headers["Cache-Control"] = "public, max-age=3600, s-maxage=3600";
  }
  headers["X-Content-Type-Options"] = "nosniff";

  return new Response(svg, {
    status: 200,
    headers,
  });
}

export function sendErrorSvg(svg) {
  return new Response(svg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "no-cache, no-store, must-revalidate",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function fetchAsBase64DataUri(url) {
  if (!url) return null;
  const cacheKey = `b64_${url}`;
  const cachedVal = cache.get(cacheKey);
  if (cachedVal) return cachedVal;

  try {
    const res = await fetch(url);
    if (res.ok) {
      const contentType = res.headers.get('content-type') || (url.endsWith('.png') ? 'image/png' : 'image/svg+xml');
      const arrayBuffer = await res.arrayBuffer();
      const base64 = Buffer.from(arrayBuffer).toString('base64');
      const dataUri = `data:${contentType};base64,${base64}`;
      cache.set(cacheKey, dataUri, 86400);
      return dataUri;
    }
  } catch (e) {
    console.error(`[fetchAsBase64DataUri] Failed for ${url}:`, e.message);
  }
  return null;
}
