import { defineAdditionalConfig } from 'vitepress'
import { ecosystem } from '../.vitepress/ecosystem.mts'

export default defineAdditionalConfig({
  title: 'Fresns Extensions',
  description: 'Utilize the open-source potential of Fresns to extend and fortify its core capabilities. Our framework offers developers the flexibility to enhance the community experience and add personalized functionality.',

  themeConfig: {
    nav: [
      { text: 'Guide', link: '/extensions/guide/', activeMatch: '^/extensions/guide/' },
      { text: 'Development', link: '/extensions/development/', activeMatch: '^/extensions/development/' },
      { text: 'Database', link: '/extensions/database/', activeMatch: '^/extensions/database/' },
      { text: 'Configs', link: '/extensions/configs/', activeMatch: '^/extensions/configs/' },
      {
        text: 'Supports',
        items: [
          { text: 'Cmd Words', link: '/extensions/supports/cmd-words/basic.md' },
          { text: 'Helpers', link: '/extensions/supports/helpers/config.md' },
          { text: 'Utilities', link: '/extensions/supports/utilities/config.md' },
        ],
        activeMatch: '^/extensions/supports/',
      },
      ecosystem,
    ],

    sidebar: {
      '/extensions/guide/': sidebarGuide(),
      '/extensions/development/': sidebarDevelopment(),
      '/extensions/database/': sidebarDatabase(),
      '/extensions/configs/': sidebarConfigs(),
      '/extensions/supports/': sidebarSupports(),
    },
  },
})

// sidebarGuide
function sidebarGuide() {
  return [
    {
      text: 'Guide',
      items: [
        { text: 'Introduction', link: '/extensions/guide/' },
        { text: 'Using', link: '/extensions/guide/using.md' },
        { text: 'Product Idea', link: '/extensions/guide/idea.md' },
      ]
    }
  ]
}

// sidebarDevelopment
function sidebarDevelopment() {
  return [
    {
      text: 'Development',
      items: [
        { text: 'Introduction', link: '/extensions/development/' },
        { text: 'Error Code', link: '/extensions/development/error-code.md' },
        { text: 'Multilingual', link: '/extensions/development/multilingual.md' },
        {
          text: 'Document Reference',
          items: [
            { text: 'Plugin Dev Artisan', link: 'https://pm.fresns.org/artisan/started.html' },
            { text: 'Cmd Word Dev', link: 'https://pm.fresns.org/command-word/development.html' },
            { text: 'Cmd Word Usage', link: 'https://pm.fresns.org/command-word/usage.html' },
          ]
        },
        {
          text: 'Function Reference',
          items: [
            { text: 'Crontab and Subscribe', link: '/extensions/development/functions.md' },
            { text: 'Verify Access Token', link: '/extensions/development/verify-access-token.md' },
          ]
        },
        {
          text: 'Plugin Reference',
          items: [
            { text: 'Storage', link: '/extensions/development/storage.md' },
            { text: 'Editor', link: '/extensions/development/editor.md' },
            { text: 'Content Handler', link: '/extensions/development/content-handler.md' },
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
        text: 'Overview',
        items: [
          { text: 'Introduction', link: '/extensions/database/' },
          { text: 'Numbered Description', link: '/extensions/database/numbered-description.md' },
        ]
      },
      {
        text: 'Systems',
        collapsed: false,
        items: [
          { text: 'configs', link: '/extensions/database/systems/configs.md' },
          { text: 'code_messages', link: '/extensions/database/systems/code-messages.md' },
          { text: 'language_packs', link: '/extensions/database/systems/language-packs.md' },
          { text: 'session_keys', link: '/extensions/database/systems/session-keys.md' },
          { text: 'session_tokens', link: '/extensions/database/systems/session-tokens.md' },
          { text: 'session_logs', link: '/extensions/database/systems/session-logs.md' },
          { text: 'files', link: '/extensions/database/systems/files.md' },
          { text: 'file_usages', link: '/extensions/database/systems/file-usages.md' },
          { text: 'file_downloads', link: '/extensions/database/systems/file-downloads.md' },
        ]
      },
      {
        text: 'Apps',
        collapsed: false,
        items: [
          { text: 'apps', link: '/extensions/database/apps/apps.md' },
          { text: 'app_usages', link: '/extensions/database/apps/app-usages.md' },
          { text: 'app_badges', link: '/extensions/database/apps/app-badges.md' },
        ]
      },
      {
        text: 'Accounts',
        collapsed: false,
        items: [
          { text: 'accounts', link: '/extensions/database/accounts/accounts.md' },
          { text: 'account_connects', link: '/extensions/database/accounts/account-connects.md' },
          { text: 'account_wallets', link: '/extensions/database/accounts/account-wallets.md' },
          { text: 'account_wallet_logs', link: '/extensions/database/accounts/account-wallet-logs.md' },
        ]
      },
      {
        text: 'Users',
        collapsed: false,
        items: [
          { text: 'roles', link: '/extensions/database/users/roles.md' },
          { text: 'users', link: '/extensions/database/users/users.md' },
          { text: 'user_stats', link: '/extensions/database/users/user-stats.md' },
          { text: 'user_logs', link: '/extensions/database/users/user-logs.md' },
          { text: 'user_extcredits_logs', link: '/extensions/database/users/user-extcredits-logs.md' },
          { text: 'user_roles', link: '/extensions/database/users/user-roles.md' },
          { text: 'user_likes', link: '/extensions/database/users/user-likes.md' },
          { text: 'user_follows', link: '/extensions/database/users/user-follows.md' },
        ]
      },
      {
        text: 'Interactions',
        collapsed: false,
        items: [
          { text: 'mentions', link: '/extensions/database/interactions/mentions.md' },
          { text: 'notifications', link: '/extensions/database/interactions/notifications.md' },
          { text: 'conversations', link: '/extensions/database/interactions/conversations.md' },
          { text: 'conversation_messages', link: '/extensions/database/interactions/conversation-messages.md' },
        ]
      },
      {
        text: 'Content',
        collapsed: false,
        items: [
          { text: 'posts', link: '/extensions/database/contents/posts.md' },
          { text: 'post_auths', link: '/extensions/database/contents/post-auths.md' },
          { text: 'post_users', link: '/extensions/database/contents/post-users.md' },
          { text: 'post_logs', link: '/extensions/database/contents/post-logs.md' },
          { text: 'comments', link: '/extensions/database/contents/comments.md' },
          { text: 'comment_logs', link: '/extensions/database/contents/comment-logs.md' },
        ]
      },
      {
        text: 'Content Category',
        collapsed: false,
        items: [
          { text: 'groups', link: '/extensions/database/contents/groups.md' },
          { text: 'group_admins', link: '/extensions/database/contents/group-admins.md' },
          { text: 'hashtags', link: '/extensions/database/contents/hashtags.md' },
          { text: 'hashtag_usages', link: '/extensions/database/contents/hashtag-usages.md' },
          { text: 'geotags', link: '/extensions/database/contents/geotags.md' },
          { text: 'geotag_usages', link: '/extensions/database/contents/geotag-usages.md' },
          { text: 'domains', link: '/extensions/database/contents/domains.md' },
          { text: 'domain_links', link: '/extensions/database/contents/domain-links.md' },
          { text: 'domain_link_usages', link: '/extensions/database/contents/domain-link-usages.md' },
        ]
      },
      {
        text: 'Content Configuration',
        collapsed: false,
        items: [
          { text: 'archives', link: '/extensions/database/extends/archives.md' },
          { text: 'archive_usages', link: '/extensions/database/extends/archive-usages.md' },
          { text: 'operations', link: '/extensions/database/extends/operations.md' },
          { text: 'operation_usages', link: '/extensions/database/extends/operation-usages.md' },
          { text: 'extends', link: '/extensions/database/extends/extends.md' },
          { text: 'extend_usages', link: '/extensions/database/extends/extend-usages.md' },
          { text: 'extend_users', link: '/extensions/database/extends/extend-users.md' },
          { text: 'stickers', link: '/extensions/database/extends/stickers.md' },
          { text: 'seo', link: '/extensions/database/extends/seo.md' },
          { text: 'cities', link: '/extensions/database/extends/cities.md' },
        ]
      },
      {
        text: 'Temporary Data',
        collapsed: false,
        items: [
          { text: 'temp_verify_codes', link: '/extensions/database/temporary/verify-codes.md' },
          { text: 'temp_callback_contents', link: '/extensions/database/temporary/callback-contents.md' },
        ]
      },
  ]
}

// sidebarConfigs
function sidebarConfigs() {
  return [
    {
      text: 'Dictionary Data',
      items: [
        { text: 'Platforms', link: '/extensions/configs/dictionary/platforms.md' },
        { text: 'Connects', link: '/extensions/configs/dictionary/connects.md' },
        { text: 'Maps', link: '/extensions/configs/dictionary/maps.md' },
        { text: 'Continents', link: '/extensions/configs/dictionary/continents.md' },
        { text: 'Area Codes', link: '/extensions/configs/dictionary/area-codes.md' },
        { text: 'Language Codes', link: '/extensions/configs/dictionary/language-codes.md' },
        { text: 'Currency Codes', link: '/extensions/configs/dictionary/currency-codes.md' },
        { text: 'Timezone', link: '/extensions/configs/dictionary/timezone.md' },
      ]
    },
    {
      text: 'Fresns Panel',
      items: [
        {
          text: 'Dashboard',
          collapsed: false,
          items: [
            { text: 'Events', link: '/extensions/configs/panel/events.md' },
            { text: 'Settings', link: '/extensions/configs/panel/settings.md' },
          ]
        },
        {
          text: 'Systems',
          collapsed: false,
          items: [
            { text: 'Languages', link: '/extensions/configs/panel/languages.md' },
            { text: 'Storage', link: '/extensions/configs/panel/storage.md' },
            { text: 'General', link: '/extensions/configs/panel/general.md' },
            { text: 'Policy', link: '/extensions/configs/panel/policy.md' },
            { text: 'Send', link: '/extensions/configs/panel/send.md' },
            { text: 'Account', link: '/extensions/configs/panel/account.md' },
            { text: 'Wallet', link: '/extensions/configs/panel/wallet.md' },
          ]
        },
        {
          text: 'Operations',
          collapsed: false,
          items: [
            { text: 'User', link: '/extensions/configs/panel/user.md' },
            { text: 'Publish', link: '/extensions/configs/panel/publish.md' },
            { text: 'Content', link: '/extensions/configs/panel/content.md' },
            { text: 'Interaction', link: '/extensions/configs/panel/interaction.md' },
          ]
        },
        {
          text: 'Extends',
          collapsed: false,
          items: [
            { text: 'Content Handler', link: '/extensions/configs/panel/content-handler.md' },
            { text: 'Command Words', link: '/extensions/configs/panel/command-word.md' },
          ]
        },
        {
          text: 'Clients',
          collapsed: false,
          items: [
            { text: 'Channels', link: '/extensions/configs/panel/channels.md' },
            { text: 'Paths', link: '/extensions/configs/panel/paths.md' },
            { text: 'Language Packs', link: '/extensions/configs/panel/language-packs.md' },
            { text: 'Basic', link: '/extensions/configs/panel/basic.md' },
          ]
        },
        {
          text: 'App Center',
          collapsed: false,
          items: [
            { text: 'Themes', link: '/extensions/configs/panel/themes.md' },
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
      text: 'Command Words',
      collapsed: false,
      items: [
        { text: 'Basic', link: '/extensions/supports/cmd-words/basic.md' },
        { text: 'Send', link: '/extensions/supports/cmd-words/send.md' },
        { text: 'Account', link: '/extensions/supports/cmd-words/account.md' },
        { text: 'User', link: '/extensions/supports/cmd-words/user.md' },
        { text: 'Wallet', link: '/extensions/supports/cmd-words/wallet.md' },
        { text: 'File', link: '/extensions/supports/cmd-words/file.md' },
        { text: 'Content', link: '/extensions/supports/cmd-words/content.md' },
        { text: 'Manage', link: '/extensions/supports/cmd-words/manage.md' },
        { text: 'Crontab', link: '/extensions/supports/cmd-words/crontab.md' },
      ]
    },
    {
      text: 'Helpers',
      collapsed: false,
      items: [
        { text: 'Config', link: '/extensions/supports/helpers/config.md' },
        { text: 'Language', link: '/extensions/supports/helpers/language.md' },
        { text: 'Plugin', link: '/extensions/supports/helpers/plugin.md' },
        { text: 'File', link: '/extensions/supports/helpers/file.md' },
        { text: 'Date', link: '/extensions/supports/helpers/date.md' },
        { text: 'Str', link: '/extensions/supports/helpers/str.md' },
        { text: 'Primary', link: '/extensions/supports/helpers/primary.md' },
        { text: 'Interaction', link: '/extensions/supports/helpers/interaction.md' },
      ]
    },
    {
      text: 'Utilities',
      collapsed: false,
      items: [
        { text: 'General', link: '/extensions/supports/utilities/general.md' },
        { text: 'Config', link: '/extensions/supports/utilities/config.md' },
        { text: 'Array', link: '/extensions/supports/utilities/arr.md' },
        { text: 'File', link: '/extensions/supports/utilities/file.md' },
        { text: 'Interaction', link: '/extensions/supports/utilities/interaction.md' },
        { text: 'Permission', link: '/extensions/supports/utilities/permission.md' },
        { text: 'Validation', link: '/extensions/supports/utilities/validation.md' },
      ]
    },
  ]
}
