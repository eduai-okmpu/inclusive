/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Allow any hostname just for prototype handling of Yandex Disk direct links
      },
    ],
  },
};

export default nextConfig;
