import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Server output keeps /api/wa and /api/leads on Vercel functions.
// All marketing pages explicitly opt into prerendering for fast static delivery.
export default defineConfig({ output: 'server', adapter: vercel() });
