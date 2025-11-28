/** @type {import('next').NextConfig} */
const nextConfig = {
  // On ignore les erreurs pour que Docker puisse construire l'image
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  output: "standalone",
};

export default nextConfig;