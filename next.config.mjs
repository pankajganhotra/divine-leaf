/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lets parallel local builds use separate output folders (defaults to .next).
  images: { remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }] },
  redirects: async () => [{ source: "/admin/:path*", destination: "https://cms.thevibecoder.co.in/p/divine-leaf", permanent: false }],
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Legal pages live as static files in /public (privacy.html, etc.) — served as-is.
};

export default nextConfig;
