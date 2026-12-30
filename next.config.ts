import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	/* config options here */
	agentRules: false, // We don't want to regenerate rules because we have customized agent instruction files.
	experimental: {
		agentFeedback: false, // We don't allow our agents to burn any tokens we don't approve.
	},
	cacheComponents: true,
	partialPrefetching: true,
	turbopack: {
		rules: {
			'*.css': {
				loaders: ['@tailwindcss/turbopack'],
				as: '*.css',
			},
		},
	},
};

export default nextConfig;
