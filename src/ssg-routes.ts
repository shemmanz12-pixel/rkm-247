// src/ssg-routes.ts
import { towns } from './townConfig'; // Make sure this path points to your single master towns file

// Standard core static pages
const coreRoutes = [
  '/',
  '/about',
  '/services',
  '/reviews',
  '/faq',
  '/locations'
];

// Dynamically generate all 8 drainage landing variations for every town/village in your dictionary
const dynamicTownRoutes: string[] = [];

Object.keys(towns).forEach((slug) => {
  dynamicTownRoutes.push(`/blocked-drains/${slug}/`);
  dynamicTownRoutes.push(`/drain-unblocking/${slug}/`);
  dynamicTownRoutes.push(`/internal-blockages/${slug}/`);
  dynamicTownRoutes.push(`/cctv-drain-survey/${slug}/`);
  dynamicTownRoutes.push(`/drain-jetting/${slug}/`);
  dynamicTownRoutes.push(`/root-cutting/${slug}/`);
  dynamicTownRoutes.push(`/drain-relining/${slug}/`);
  dynamicTownRoutes.push(`/drain-repairs/${slug}/`);
});

// Merge them together to fuel your Vite build script and Sitemap builder automatically
const ssgRoutes = [...coreRoutes, ...dynamicTownRoutes];

export default ssgRoutes;