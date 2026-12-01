import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'en-US',
  title: 'GameBuild SDK',
  description: 'GameBuild SDK and AdSpace integration documentation',
  cleanUrls: true,
  lastUpdated: true,
  base: process.env.DOCS_BASE || '/',
  head: [
    ['meta', { name: 'theme-color', content: '#1000aa' }],
    ['link', { rel: 'icon', type: 'image/png', media: '(prefers-color-scheme: light)', href: 'https://framerusercontent.com/images/xzVC1dVdsKGzjRgB4ubHVPvlE.png' }],
    ['link', { rel: 'icon', type: 'image/png', media: '(prefers-color-scheme: dark)', href: 'https://framerusercontent.com/images/TQg3uE8OzPZXMovcB7J2llXcs.png' }],
    ['link', { rel: 'apple-touch-icon', href: 'https://framerusercontent.com/images/xzVC1dVdsKGzjRgB4ubHVPvlE.png' }]
  ],
  themeConfig: {
    logo: 'https://framerusercontent.com/images/5NrQqL9SSptppnwLStwcy6FsW2U.png',
    siteTitle: 'GameBuild Docs',
    nav: [
      { text: 'Quick Start', link: '/guide/getting-started' },
      { text: 'AdSpace', link: '/adspace/overview' },
      { text: 'API', link: '/api/sdk' }
    ],
    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'Introduction', link: '/' },
          { text: 'Install and Initialize', link: '/guide/getting-started' },
          { text: 'Configuration and Networks', link: '/guide/configuration' }
        ]
      },
      {
        text: 'AdSpace for Publishers',
        items: [
          { text: 'Overview', link: '/adspace/overview' },
          { text: 'Fetch and Display Ads', link: '/adspace/ad-serving' },
          { text: 'Trade and Rent Ad Spots', link: '/adspace/marketplace' },
          { text: 'Earnings and Withdrawals', link: '/adspace/withdrawals' }
        ]
      },
      {
        text: 'Multichain Assets',
        items: [
          { text: 'Asset Management', link: '/assets/multichain' }
        ]
      },
      {
        text: 'Reference',
        items: [
          { text: 'SDK API', link: '/api/sdk' },
          { text: 'Deploy the Docs', link: '/deployment' },
          { text: 'Backend Contract', link: '/backend-contract' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/GameBuildOffical/gamebuild-sdk' }
    ],
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'On this page' },
    docFooter: { prev: 'Previous', next: 'Next' },
    lastUpdated: { text: 'Last updated' },
    footer: {
      message: 'GameBuild SDK v2 · Testnet only',
      copyright: 'Released under the MIT License'
    }
  }
})
