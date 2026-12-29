import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';

// Server output keeps /api/wa and /api/leads on Netlify Functions.
// All marketing pages explicitly opt into prerendering for fast static delivery.
export default defineConfig({
  output: 'server',
  adapter: netlify(),
});
