/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ensure USERS.md is bundled into serverless functions in Next.js 15
  outputFileTracingIncludes: {
    "/api/**": ["./USERS.md", "./USER.md"],
  },
};

export default nextConfig;
