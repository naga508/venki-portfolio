/** @type {import('next').NextConfig} */
const nextConfig = {
  // Produces a fully static site in ./out on `next build`,
  // so you can host it on Vercel, Cloudflare Pages, Netlify, or GitHub Pages.
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;
