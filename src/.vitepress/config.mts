import { defineConfig } from 'vitepress'
import { ecosystem, ecosystemZhHans } from './ecosystem.mts'

// Site-wide settings only. The nav and sidebar of each project live in its own directory:
//   src/extensions/config.mts          src/clients/config.mts
//   src/zh-hans/extensions/config.mts  src/zh-hans/clients/config.mts

const hostname = 'https://docs.fresns.org'

export default defineConfig({
  lang: 'en-US',

  title: 'Fresns Docs',
  description: 'Fresns is a free and open source social network service software, a general-purpose community product designed for cross-platform, and supports flexible and diverse content forms. It conforms to the trend of the times, satisfies a variety of operating scenarios, is more open and easier to re-development.',

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: 'https://assets.fresns.org/images/icons/fresns.png' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Fresns' }],
    ['meta', { property: 'og:description', content: 'Cross-platform general-purpose multiple content forms social network service software' }],
    ['meta', { property: 'og:image', content: 'https://assets.fresns.org/images/wikis/open-graph/open-source.jpg' }],
  ],

  transformHead({ page }) {
    const path = page.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')

    return [['meta', { property: 'og:url', content: `${hostname}/${path}` }]]
  },

  lastUpdated: true,

  cleanUrls: false,

  sitemap: {
    hostname,
  },

  themeConfig: {
    siteTitle: 'Fresns Docs',
    logo: 'https://assets.fresns.org/images/icons/fresns.png',

    search: {
      provider: 'local',
      options: {
        locales: {
          'zh-hans': {
            translations: {
              button: {
                buttonText: '搜索',
                buttonAriaLabel: '搜索'
              },
              modal: {
                displayDetails: '显示详细列表',
                resetButtonTitle: '重置搜索',
                backButtonTitle: '关闭搜索',
                noResultsText: '没有结果',
                footer: {
                  selectText: '选择',
                  selectKeyAriaLabel: '输入',
                  navigateText: '导航',
                  navigateUpKeyAriaLabel: '上箭头',
                  navigateDownKeyAriaLabel: '下箭头',
                  closeText: '关闭',
                  closeKeyAriaLabel: 'Esc'
                }
              }
            }
          }
        }
      }
    },

    nav: [
      ecosystem,
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/fresns' }
    ],

    footer: {
      message: 'Released under the Apache-2.0 License',
      copyright: 'Copyright © 2021-2027 <a href="https://github.com/jevantang" target="_blank">Jevan Tang</a>',
    },
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en-US'
    },
    'zh-hans': {
      label: '简体中文',
      lang: 'zh-Hans',
      title: 'Fresns 文档',
      description: 'Fresns 是一款免费开源的社交网络服务软件，专为跨平台而打造的通用型社区产品，支持灵活多样的内容形态，可以满足多种运营场景，符合时代潮流，更开放且更易于二次开发。',

      // merged over the root head, so only the translated tags are needed
      head: [
        ['meta', { property: 'og:description', content: '一款免费开源的社交网络服务软件' }],
        ['meta', { property: 'og:image', content: 'https://assets.fresns.org/images/wikis/open-graph/open-source-zh-hans.jpg' }],
      ],

      themeConfig: {
        siteTitle: 'Fresns 文档',

        nav: [
          ecosystemZhHans,
        ],

        returnToTopLabel: '返回顶部',
        sidebarMenuLabel: '菜单',
        darkModeSwitchLabel: '深色模式',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        langMenuLabel: '切换语言',
        skipToContentLabel: '跳转到内容',

        outline: {
          label: '本页导览'
        },

        lastUpdated: {
          text: '最后一次更新'
        },

        docFooter: {
          prev: '上一项',
          next: '下一项',
        },
      }
    }
  },
})
