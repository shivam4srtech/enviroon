/** @type {import('next').NextConfig} */
const nextConfig = {
   images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      // Add other domains as needed
      // {
      //   protocol: 'https',
      //   hostname: '**.amazonaws.com',
      // },
    ],
  },
};

export default nextConfig;
