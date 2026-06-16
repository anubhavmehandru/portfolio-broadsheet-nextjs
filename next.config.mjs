/** @type {import('next').NextConfig} */

// In CI the deploy workflow sets BASE_PATH to "/<repo-name>" so the static
// export works under https://<user>.github.io/<repo-name>. Locally it's unset,
// so the site is served from the root (http://localhost:3000).
const basePath = process.env.BASE_PATH || "";

const nextConfig = {
  reactStrictMode: true,
  output: "export", // static HTML export for GitHub Pages (writes to ./out)
  images: { unoptimized: true }, // required: no image optimization server on Pages
  trailingSlash: true, // emit /path/index.html so Pages serves routes cleanly
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
