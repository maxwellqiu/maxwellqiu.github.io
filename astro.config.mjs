import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://maxwellqiu.github.io',
  integrations: [react()],
});
