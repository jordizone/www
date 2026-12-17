// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';

import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

// keystatic admin (/keystatic) is dev-only: local mode edits files on disk,
// and its server routes would otherwise force an adapter on the static build
const isDev = process.argv.includes('dev');

// external links in markdown open in a new tab; internal ones stay in the same tab
const externalLinks = {
  name: 'external-links',
  element: {
    filter: ['a'],
    /** @param {any} node @param {any} ctx */
    visit(node, ctx) {
      if (!/^https?:\/\//.test(String(node.properties?.href ?? ''))) return;
      ctx.setProperty(node, 'target', '_blank');
      ctx.setProperty(node, 'rel', 'noopener noreferrer');
    },
  },
};

// https://astro.build/config
export default defineConfig({
  devToolbar: { enabled: false },
  markdown: { processor: satteri({ hastPlugins: [externalLinks] }) },
  integrations: [mdx(), react(), ...(isDev ? [keystatic()] : [])],
  vite: {
    plugins: [tailwindcss()],
  },
});