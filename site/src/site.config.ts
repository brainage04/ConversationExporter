import type { SiteConfig } from '@brainage04/astro-shell/config';
import manifest from '../../revenge/manifest.json';
import { sourceHref } from './data/plugin';

const siteName = manifest.name.replace(/([a-z])([A-Z])/g, '$1 $2');

export const siteConfig = {
  siteName,
  description: manifest.description,
  navItems: [
    { name: siteName, href: '/' },
    { name: 'Main site', href: 'https://brainage04.github.io/', external: true },
  ],
  sourceHref,
  faviconHref: '/pfp.webp',
  faviconType: 'image/webp',
  image: '/pfp.webp',
  themeColor: '#171218',
  themeColorLight: '#fbf5f8',
  ownerHref: 'https://github.com/brainage04',
  ownerName: 'brainage04',
} as const satisfies SiteConfig;
