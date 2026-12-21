import { defineAdditionalConfig } from 'vitepress'
import { ecosystemZhHans } from '../../.vitepress/ecosystem.mts'

export default defineAdditionalConfig({
  title: 'Fresns 扩展插件开发文档',
  description: '利用 Fresns 的开源潜力，增强和扩大 Fresns 的核心功能，提供一个强大的框架，以增强社区体验，在此基础上自由地发挥心中所想。',

  themeConfig: {
    nav: [
      { text: '指南', link: '/zh-hans/extensions/guide/', activeMatch: '^/zh-hans/extensions/guide/' },
      { text: '开发', link: '/zh-hans/extensions/development/', activeMatch: '^/zh-hans/extensions/development/' },
      { text: '数据库', link: '/zh-hans/extensions/database/', activeMatch: '^/zh-hans/extensions/database/' },
      { text: '配置', link: '/zh-hans/extensions/configs/', activeMatch: '^/zh-hans/extensions/configs/' },
      {
        text: '开发支持',
        items: [
          { text: '功能命令字', link: '/zh-hans/extensions/supports/cmd-words/basic.md' },
          { text: '辅助函数', link: '/zh-hans/extensions/supports/helpers/config.md' },
          { text: '实用程序', link: '/zh-hans/extensions/supports/utilities/config.md' },
        ],
        activeMatch: '^/zh-hans/extensions/supports/',
      },
      ecosystemZhHans,
    ],

    sidebar: {
      '/zh-hans/extensions/guide/': sidebarGuide(),
      '/zh-hans/extensions/development/': sidebarDevelopment(),
      '/zh-hans/extensions/database/': sidebarDatabase(),
      '/zh-hans/extensions/configs/': sidebarConfigs(),
      '/zh-hans/extensions/supports/': sidebarSupports(),
    },
  },
})

// sidebarGuide
function sidebarGuide() {
  return [
    {
      text: '指南',
      items: [
        { text: '介绍', link: '/zh-hans/extensions/guide/' },
        { text: '使用', link: '/zh-hans/extensions/guide/using.md' },
        { text: '产品理念', link: '/zh-hans/extensions/guide/idea.md' },
      ]
    }
  ]
}

// sidebarDevelopment
function sidebarDevelopment() {
  return [
    {
      text: '扩展开发',
      items: [
        { text: '介绍', link: '/zh-hans/extensions/development/' },
        { text: '状态码使用', link: '/zh-hans/extensions/development/error-code.md' },
        { text: '多语言说明', link: '/zh-hans/extensions/development/multilingual.md' },
        {
          text: '文档参考',
          items: [
            { text: '插件开发指令', link: 'https://pm.fresns.org/zh-hans/artisan/started.html' },
            { text: '命令字开发', link: 'https://pm.fresns.org/zh-hans/command-word/development.html' },
            { text: '命令字使用', link: 'https://pm.fresns.org/zh-hans/command-word/usage.html' },
          ]
        },
        {
          text: '功能参考',
          items: [
            { text: '定时任务和订阅', link: '/zh-hans/extensions/development/functions.md' },
            { text: '验证访问令牌', link: '/zh-hans/extensions/development/verify-access-token.md' },
          ]
        },
        {
          text: '插件参考',
          items: [
            { text: '存储服务开发', link: '/zh-hans/extensions/development/storage.md' },
            { text: '编辑器开发', link: '/zh-hans/extensions/development/editor.md' },
            { text: '内容处理开发', link: '/zh-hans/extensions/development/content-handler.md' },
          ]
        },
      ]
    }
  ]
}

// sidebarDatabase
function sidebarDatabase() {
  return  [
    {
      text: '总览',
      items: [
        { text: '介绍', link: '/zh-hans/extensions/database/' },
        { text: '编号数据说明', link: '/zh-hans/extensions/database/numbered-description.md' },
      ]
    },
    {
      text: '系统',
      collapsed: false,
      items: [
        { text: 'configs 全局配置表', link: '/zh-hans/extensions/database/systems/configs.md' },
        { text: 'code_messages 状态码信息表', link: '/zh-hans/extensions/database/systems/code-messages.md' },
        { text: 'language_packs 语言内容表', link: '/zh-hans/extensions/database/systems/language-packs.md' },
        { text: 'session_keys 交互密钥表', link: '/zh-hans/extensions/database/systems/session-keys.md' },
        { text: 'session_tokens 交互凭证表', link: '/zh-hans/extensions/database/systems/session-tokens.md' },
        { text: 'session_logs 交互日志表', link: '/zh-hans/extensions/database/systems/session-logs.md' },
        { text: 'files 文件表', link: '/zh-hans/extensions/database/systems/files.md' },
        { text: 'file_usages 文件使用记录表', link: '/zh-hans/extensions/database/systems/file-usages.md' },
        { text: 'file_downloads 文件下载记录表', link: '/zh-hans/extensions/database/systems/file-downloads.md' },
      ]
    },
    {
      text: '应用',
      collapsed: false,
      items: [
        { text: 'apps 应用表', link: '/zh-hans/extensions/database/apps/apps.md' },
        { text: 'app_usages 应用关联使用表', link: '/zh-hans/extensions/database/apps/app-usages.md' },
        { text: 'app_badges 应用徽标数据表', link: '/zh-hans/extensions/database/apps/app-badges.md' },
      ]
    },
    {
      text: '账号',
      collapsed: false,
      items: [
        { text: 'accounts 账号主表', link: '/zh-hans/extensions/database/accounts/accounts.md' },
        { text: 'account_connects 账号互联凭证表', link: '/zh-hans/extensions/database/accounts/account-connects.md' },
        { text: 'account_wallets 账号钱包表', link: '/zh-hans/extensions/database/accounts/account-wallets.md' },
        { text: 'account_wallet_logs 账号钱包交易日志表', link: '/zh-hans/extensions/database/accounts/account-wallet-logs.md' },
      ]
    },
    {
      text: '用户',
      collapsed: false,
      items: [
        { text: 'roles 角色表', link: '/zh-hans/extensions/database/users/roles.md' },
        { text: 'users 用户主表', link: '/zh-hans/extensions/database/users/users.md' },
        { text: 'user_stats 用户数据统计表', link: '/zh-hans/extensions/database/users/user-stats.md' },
        { text: 'user_logs 用户日志表', link: '/zh-hans/extensions/database/users/user-logs.md' },
        { text: 'user_extcredits_logs 用户扩展分值日志表', link: '/zh-hans/extensions/database/users/user-extcredits-logs.md' },
        { text: 'user_roles 用户角色关联表', link: '/zh-hans/extensions/database/users/user-roles.md' },
        { text: 'user_likes 用户赞记录表', link: '/zh-hans/extensions/database/users/user-likes.md' },
        { text: 'user_follows 用户关注表', link: '/zh-hans/extensions/database/users/user-follows.md' },
      ]
    },
    {
      text: '互动',
      collapsed: false,
      items: [
        { text: 'mentions 艾特记录表', link: '/zh-hans/extensions/database/interactions/mentions.md' },
        { text: 'notifications 通知表', link: '/zh-hans/extensions/database/interactions/notifications.md' },
        { text: 'conversations 对话表', link: '/zh-hans/extensions/database/interactions/conversations.md' },
        { text: 'conversation_messages 对话内容表', link: '/zh-hans/extensions/database/interactions/conversation-messages.md' },
      ]
    },
    {
      text: '内容信息',
      collapsed: false,
      items: [
        { text: 'posts 帖子主表', link: '/zh-hans/extensions/database/contents/posts.md' },
        { text: 'post_auths 帖子-授权记录表', link: '/zh-hans/extensions/database/contents/post-auths.md' },
        { text: 'post_users 帖子-特定用户表', link: '/zh-hans/extensions/database/contents/post-users.md' },
        { text: 'post_logs 帖子-日志表', link: '/zh-hans/extensions/database/contents/post-logs.md' },
        { text: 'comments 评论主表', link: '/zh-hans/extensions/database/contents/comments.md' },
        { text: 'comment_logs 评论-日志表', link: '/zh-hans/extensions/database/contents/comment-logs.md' },
      ]
    },
    {
      text: '内容归类',
      collapsed: false,
      items: [
        { text: 'groups 小组表', link: '/zh-hans/extensions/database/contents/groups.md' },
        { text: 'group_admins 小组管理员表', link: '/zh-hans/extensions/database/contents/group-admins.md' },
        { text: 'hashtags 话题表', link: '/zh-hans/extensions/database/contents/hashtags.md' },
        { text: 'hashtag_usages 话题使用记录表', link: '/zh-hans/extensions/database/contents/hashtag-usages.md' },
        { text: 'geotags 地理表', link: '/zh-hans/extensions/database/contents/geotags.md' },
        { text: 'geotag_usages 地理使用记录表', link: '/zh-hans/extensions/database/contents/geotag-usages.md' },
        { text: 'domains 域名表', link: '/zh-hans/extensions/database/contents/domains.md' },
        { text: 'domain_links 域名链接表', link: '/zh-hans/extensions/database/contents/domain-links.md' },
        { text: 'domain_link_usages 链接使用记录表', link: '/zh-hans/extensions/database/contents/domain-link-usages.md' },
      ]
    },
    {
      text: '内容配置',
      collapsed: false,
      items: [
        { text: 'archives 扩展参数表', link: '/zh-hans/extensions/database/extends/archives.md' },
        { text: 'archive_usages 扩展参数使用表', link: '/zh-hans/extensions/database/extends/archive-usages.md' },
        { text: 'operations 扩展资料表', link: '/zh-hans/extensions/database/extends/operations.md' },
        { text: 'operation_usages 扩展资料使用表', link: '/zh-hans/extensions/database/extends/operation-usages.md' },
        { text: 'extends 扩展内容表', link: '/zh-hans/extensions/database/extends/extends.md' },
        { text: 'extend_usages 扩展内容使用表', link: '/zh-hans/extensions/database/extends/extend-usages.md' },
        { text: 'extend_users 扩展参与用户表', link: '/zh-hans/extensions/database/extends/extend-users.md' },
        { text: 'stickers 表情表', link: '/zh-hans/extensions/database/extends/stickers.md' },
        { text: 'seo 搜索引擎优化信息表', link: '/zh-hans/extensions/database/extends/seo.md' },
        { text: 'cities 城市字典', link: '/zh-hans/extensions/database/extends/cities.md' },
      ]
    },
    {
      text: '临时数据',
      collapsed: false,
      items: [
        { text: 'temp_verify_codes 验证码表', link: '/zh-hans/extensions/database/temporary/verify-codes.md' },
        { text: 'temp_callback_contents 回调内容表', link: '/zh-hans/extensions/database/temporary/callback-contents.md' },
      ]
    },
  ]
}

// sidebarConfigs
function sidebarConfigs() {
  return [
    {
      text: '字典数据',
      items: [
        { text: '终端平台编号', link: '/zh-hans/extensions/configs/dictionary/platforms.md' },
        { text: '互联平台编号', link: '/zh-hans/extensions/configs/dictionary/connects.md' },
        { text: '地图服务商编号', link: '/zh-hans/extensions/configs/dictionary/maps.md' },
        { text: '七大洲编号', link: '/zh-hans/extensions/configs/dictionary/continents.md' },
        { text: '地区代码', link: '/zh-hans/extensions/configs/dictionary/area-codes.md' },
        { text: '语言代码', link: '/zh-hans/extensions/configs/dictionary/language-codes.md' },
        { text: '货币代码', link: '/zh-hans/extensions/configs/dictionary/currency-codes.md' },
        { text: '时区选项', link: '/zh-hans/extensions/configs/dictionary/timezone.md' },
      ]
    },
    {
      text: '控制面板',
      items: [
        {
          text: '仪表盘',
          collapsed: false,
          items: [
            { text: '事件', link: '/zh-hans/extensions/configs/panel/events.md' },
            { text: '设置', link: '/zh-hans/extensions/configs/panel/settings.md' },
          ]
        },
        {
          text: '系统',
          collapsed: false,
          items: [
            { text: '语言设置', link: '/zh-hans/extensions/configs/panel/languages.md' },
            { text: '存储设置', link: '/zh-hans/extensions/configs/panel/storage.md' },
            { text: '站点设置', link: '/zh-hans/extensions/configs/panel/general.md' },
            { text: '政策设置', link: '/zh-hans/extensions/configs/panel/policy.md' },
            { text: '发信设置', link: '/zh-hans/extensions/configs/panel/send.md' },
            { text: '账户设置', link: '/zh-hans/extensions/configs/panel/account.md' },
            { text: '钱包设置', link: '/zh-hans/extensions/configs/panel/wallet.md' },
          ]
        },
        {
          text: '运营',
          collapsed: false,
          items: [
            { text: '用户配置', link: '/zh-hans/extensions/configs/panel/user.md' },
            { text: '发表配置', link: '/zh-hans/extensions/configs/panel/publish.md' },
            { text: '内容配置', link: '/zh-hans/extensions/configs/panel/content.md' },
            { text: '互动配置', link: '/zh-hans/extensions/configs/panel/interaction.md' },
          ]
        },
        {
          text: '扩展',
          collapsed: false,
          items: [
            { text: '内容处理扩展', link: '/zh-hans/extensions/configs/panel/content-handler.md' },
            { text: '接口命令字扩展', link: '/zh-hans/extensions/configs/panel/command-word.md' },
          ]
        },
        {
          text: '客户端',
          collapsed: false,
          items: [
            { text: '频道配置', link: '/zh-hans/extensions/configs/panel/channels.md' },
            { text: '路径配置', link: '/zh-hans/extensions/configs/panel/paths.md' },
            { text: '语言包配置', link: '/zh-hans/extensions/configs/panel/language-packs.md' },
            { text: '客户端基础配置', link: '/zh-hans/extensions/configs/panel/basic.md' },
          ]
        },
        {
          text: '应用中心',
          collapsed: false,
          items: [
            { text: '主题模板', link: '/zh-hans/extensions/configs/panel/themes.md' },
          ]
        },
      ]
    }
  ]
}

// sidebarSupports
function sidebarSupports() {
  return  [
    {
      text: '功能命令字',
      collapsed: false,
      items: [
        { text: '基础功能', link: '/zh-hans/extensions/supports/cmd-words/basic.md' },
        { text: '发信功能', link: '/zh-hans/extensions/supports/cmd-words/send.md' },
        { text: '账号功能', link: '/zh-hans/extensions/supports/cmd-words/account.md' },
        { text: '用户功能', link: '/zh-hans/extensions/supports/cmd-words/user.md' },
        { text: '钱包功能', link: '/zh-hans/extensions/supports/cmd-words/wallet.md' },
        { text: '文件功能', link: '/zh-hans/extensions/supports/cmd-words/file.md' },
        { text: '内容功能', link: '/zh-hans/extensions/supports/cmd-words/content.md' },
        { text: '管理功能', link: '/zh-hans/extensions/supports/cmd-words/manage.md' },
        { text: '定时任务', link: '/zh-hans/extensions/supports/cmd-words/crontab.md' },
      ]
    },
    {
      text: '辅助函数',
      collapsed: false,
      items: [
        { text: '配置 ConfigHelper', link: '/zh-hans/extensions/supports/helpers/config.md' },
        { text: '语言 LanguageHelper', link: '/zh-hans/extensions/supports/helpers/language.md' },
        { text: '插件 PluginHelper', link: '/zh-hans/extensions/supports/helpers/plugin.md' },
        { text: '文件 FileHelper', link: '/zh-hans/extensions/supports/helpers/file.md' },
        { text: '时间 DateHelper', link: '/zh-hans/extensions/supports/helpers/date.md' },
        { text: '数据处理 StrHelper', link: '/zh-hans/extensions/supports/helpers/str.md' },
        { text: '主键转换 PrimaryHelper', link: '/zh-hans/extensions/supports/helpers/primary.md' },
        { text: '互动配置 InteractionHelper', link: '/zh-hans/extensions/supports/helpers/interaction.md' },
      ]
    },
    {
      text: '实用程序',
      collapsed: false,
      items: [
        { text: '通用工具 GeneralUtility', link: '/zh-hans/extensions/supports/utilities/general.md' },
        { text: '配置工具 ConfigUtility', link: '/zh-hans/extensions/supports/utilities/config.md' },
        { text: '数组工具 ArrUtility', link: '/zh-hans/extensions/supports/utilities/arr.md' },
        { text: '文件工具 FileUtility', link: '/zh-hans/extensions/supports/utilities/file.md' },
        { text: '互动工具 InteractionUtility', link: '/zh-hans/extensions/supports/utilities/interaction.md' },
        { text: '鉴权工具 PermissionUtility', link: '/zh-hans/extensions/supports/utilities/permission.md' },
        { text: '验证工具 ValidationUtility', link: '/zh-hans/extensions/supports/utilities/validation.md' },
      ]
    },
  ]
}
