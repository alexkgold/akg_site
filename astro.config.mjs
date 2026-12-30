import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const r = '/posts/2019-11-09-upgrading-to-r-';

export default defineConfig({
  site: 'https://alexkgold.space',
  // The default ('jsx') drops the space where a line break falls between a word and a link.
  compressHTML: true,
  integrations: [sitemap()],
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
  // Old .html addresses are handled by the small files in public/.
  redirects: {
    '/posts/2019-07-07-r-big-data': 'https://rviews.rstudio.com/2019/07/17/3-big-data-strategies-for-r/',
    '/posts/2019-10-17-production-shiny-w-pins': 'https://rviews.rstudio.com/2019/10/17/deploying-data-with-pins/',
    '/2019/01/19/upgrading-to-r-at-rstudio-conf-2019': `${r}rstudio-conf-2019/`,
    '/2019/01/19/upgrading-to-r-1-excitement-skills': `${r}1-excitement-skills/`,
    '/2019/01/23/upgrading-to-r-2-failure-s-coming-get-ready': `${r}2-failures-coming-get-ready/`,
    '/2019/02/20/upgrading-to-r-3-be-the-data-engineer-they-need': `${r}3-be-the-data-engineer-you-need/`,
  },
});
