/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  serverActions: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
