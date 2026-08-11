/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ensure USERS.md is bundled into Vercel serverless functions
  outputFileTracingIncludes: {
    "/api/**": ["./USERS.md", "./USER.md"],
  },
};

export default nextConfig;
