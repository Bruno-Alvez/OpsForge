/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	transpilePackages: ['@opsforge/ui'],
		images: {
			remotePatterns: [
				{
					protocol: 'https',
					hostname: 'cdn.jsdelivr.net',
				},
				{
					protocol: 'https',
					hostname: 'www.hostinger.com.br',
				},
				{
					protocol: 'https',
					hostname: 'railway.app',
				},
				{
					protocol: 'https',
					hostname: 'images.unsplash.com',
				},
				{
					protocol: 'https',
					hostname: 'raw.githubusercontent.com',
				},
				{
					protocol: 'https',
					hostname: 'api.dicebear.com',
				},
			],
		},
};

module.exports = nextConfig;
