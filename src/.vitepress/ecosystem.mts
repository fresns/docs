import type { DefaultTheme } from 'vitepress'

// Shared by the home pages and every project nav

export const ecosystem: DefaultTheme.NavItem = {
  text: 'Ecosystem',
  items: [
    { text: 'Community', link: 'https://discuss.fresns.org/' },
    { text: 'App Center', link: 'https://apps.fresns.org/' },
    { text: 'Developer Platform', link: 'https://developer.fresns.org/' },
  ],
}

export const ecosystemZhHans: DefaultTheme.NavItem = {
  text: '生态系统',
  items: [
    { text: '交流社区', link: 'https://discuss.fresns.org/' },
    { text: '应用中心', link: 'https://apps.fresns.org/zh-hans' },
    { text: '开发者中心', link: 'https://developer.fresns.org/zh-hans' },
  ],
}
