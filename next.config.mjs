/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for Netlify drag-and-drop deploys (site has no server features)
  output: "export",
  images: {
    // next/image optimization needs a server; serve the originals as-is
    unoptimized: true,
  },
};

export default nextConfig;
