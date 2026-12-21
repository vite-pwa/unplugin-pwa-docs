import type { DefaultTheme } from 'vitepress'

export interface CoreTeam extends Partial<DefaultTheme.TeamMember> {
  avatar: string
  name: string
  // required to download avatars from GitHub
  github: string
  bluesky?: string
  webtools?: string
  discord?: string
  youtube?: string
  sponsor?: string
  title?: string
  org?: string
  desc?: string
}

function createLinks(tm: CoreTeam): CoreTeam {
  tm.links = [
    { icon: 'github', link: `https://github.com/${tm.github}` },
  ]
  if (tm.bluesky) {
    tm.links.push({ icon: 'bluesky', link: `https://bsky.app/profile/${tm.bluesky}` })
  }

  if (tm.webtools) {
    tm.links.push({ icon: 'mastodon', link: `https://elk.zone/m.webtoo.ls/@${tm.webtools}` })
  }

  if (tm.discord) {
    tm.links.push({ icon: 'discord', link: tm.discord })
  }

  if (tm.youtube) {
    tm.links.push({ icon: 'youtube', link: `https://www.youtube.com/@${tm.youtube}` })
  }

  ;(tm as any).teamMember = true

  return tm
}

const plainTeamMembers = [
  {
    avatar: '/team-avatars/antfu.webp',
    name: 'Anthony Fu',
    github: 'antfu',
    bluesky: 'antfu.me',
    webtools: 'antfu',
    youtube: 'antfu',
    discord: 'https://chat.antfu.me',
    sponsor: 'https://github.com/sponsors/antfu',
    title: 'A fanatical open sourceror',
    org: 'Vercel',
    orgLink: 'https://vercel.com/',
    desc: 'Core team member of Vite & Vue',
  },
  {
    avatar: '/team-avatars/userquin.webp',
    name: 'Joaquín Sánchez',
    github: 'userquin',
    webtools: 'userquin',
    bluesky: 'userquin.bsky.social',
    title: 'A fullstack and android developer',
    desc: 'Vite\'s fanatical follower & Vue core team member',
  },
  {
    avatar: '/team-avatars/danielroe.webp',
    name: 'Daniel Roe',
    github: 'danielroe',
    bluesky: 'danielroe.dev',
    webtools: 'daniel@roe.dev',
    youtube: 'danielroe',
    sponsor: 'https://github.com/sponsors/danielroe',
    title: 'Member of Technical Staff',
    org: 'Vercel',
    orgLink: 'https://vercel.com/',
    desc: 'Nuxt Project Lead & Vue core team member',
  },
  {
    avatar: '/team-avatars/brc-dd.webp',
    name: 'Divyansh Singh',
    github: 'brc-dd',
    bluesky: 'brc-dd.dev',
    sponsor: 'https://github.com/sponsors/brc-dd',
    title: 'Director',
    org: 'Global Brain Corporation',
    orgLink: 'https://globalbrains.com',
    desc: 'Vue.js Core Team Member & VitePress Maintainer',
  },
]

const teamMembers = plainTeamMembers.map(tm => createLinks(tm))

export { teamMembers }
