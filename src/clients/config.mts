import { defineAdditionalConfig } from 'vitepress'
import { ecosystem } from '../.vitepress/ecosystem.mts'

export default defineAdditionalConfig({
  title: 'Fresns Clients',
  description: 'Develop client applications with Fresns unified and standardized APIs. Craft applications suited for various environments with a single development effort, ensuring compatibility and developer efficiency.',

  themeConfig: {
    nav: [
      { text: 'Guide', link: '/clients/guide/', activeMatch: '^/clients/guide/' },
      { text: 'API', link: '/clients/api/', activeMatch: '^/clients/api/' },
      { text: 'Reference', link: '/clients/reference/', activeMatch: '^/clients/reference/' },
      { text: 'SDK', link: '/clients/sdk/', activeMatch: '^/clients/sdk/' },
      ecosystem,
    ],

    sidebar: {
      '/clients/guide/': sidebarGuide(),
      '/clients/api/': sidebarApi(),
      '/clients/reference/': sidebarReference(),
      '/clients/sdk/': sidebarSdk(),
    },
  },
})

// sidebarGuide
function sidebarGuide() {
  return [
    {
      text: 'Guide',
      items: [
        { text: 'Introduction', link: '/clients/guide/' },
        { text: 'Product Idea', link: '/clients/guide/idea.md' },
        { text: 'Directions', link: '/clients/guide/directions.md' },
        { text: 'Release Notes', link: '/clients/guide/changelog.md' },
      ]
    }
  ]
}

// sidebarApi
function sidebarApi() {
  return [
    { text: 'API Overview', link: '/clients/api/' },
    {
      text: 'Global',
      collapsed: false,
      items: [
        { text: 'Client Status', link: '/clients/api/global/status.md' },
        { text: 'Configs', link: '/clients/api/global/configs.md' },
        { text: 'Language Pack', link: '/clients/api/global/language-pack.md' },
        { text: 'Extend Channels', link: '/clients/api/global/channels.md' },
        { text: 'Extend Archives', link: '/clients/api/global/archives.md' },
        { text: 'Content Types', link: '/clients/api/global/content-types.md' },
        { text: 'User Roles', link: '/clients/api/global/roles.md' },
        { text: 'Stickers', link: '/clients/api/global/stickers.md' },
      ]
    },
    {
      text: 'Common',
      collapsed: false,
      items: [
        { text: 'IP Information', link: '/clients/api/common/ip-info.md' },
        { text: 'Input Tips', link: '/clients/api/common/input-tips.md' },
        { text: 'Command Word Request', link: '/clients/api/common/cmd-word.md' },
        { text: 'File: Make S3 Upload Token', link: '/clients/api/common/file-upload-token.md' },
        { text: 'File: Upload', link: '/clients/api/common/file-upload.md' },
        { text: 'File: Update Info', link: '/clients/api/common/file-update.md' },
        { text: 'File: Download Link', link: '/clients/api/common/file-link.md' },
        { text: 'File: Download Users', link: '/clients/api/common/file-users.md' },
      ]
    },
    {
      text: 'Account',
      collapsed: false,
      items: [
        { text: 'Login', link: '/clients/api/account/login.md' },
        { text: 'Logout', link: '/clients/api/account/logout.md' },
        { text: 'Account Detail', link: '/clients/api/account/detail.md' },
        { text: 'Wallet Records', link: '/clients/api/account/wallet-records.md' },
      ]
    },
    {
      text: 'User',
      collapsed: false,
      items: [
        {
          text: 'Function',
          items: [
            { text: 'Login', link: '/clients/api/user/login.md' },
            { text: 'Overview', link: '/clients/api/user/overview.md' },
            { text: 'Extcredits Records', link: '/clients/api/user/extcredits-records.md' },
            { text: 'Update Profile', link: '/clients/api/user/update-profile.md' },
            { text: 'Update Setting', link: '/clients/api/user/update-setting.md' },
            { text: 'Mark', link: '/clients/api/user/mark.md' },
            { text: 'Update Mark Note', link: '/clients/api/user/mark-note.md' },
            { text: 'Extend Action', link: '/clients/api/user/extend-action.md' },
          ]
        },
        {
          text: 'Interactive',
          items: [
            { text: 'List', link: '/clients/api/user/list.md' },
            { text: 'Detail', link: '/clients/api/user/detail.md' },
            { text: 'Followers You Know', link: '/clients/api/user/followers-you-follow.md' },
            { text: 'Interaction Users', link: '/clients/api/user/interaction.md' },
            { text: 'Mark List', link: '/clients/api/user/mark-list.md' },
          ]
        },
      ]
    },
    {
      text: 'Message',
      collapsed: false,
      items: [
        {
          text: 'Notification',
          items: [
            { text: 'List', link: '/clients/api/message/notification-list.md' },
            { text: 'Read', link: '/clients/api/message/notification-read.md' },
            { text: 'Delete', link: '/clients/api/message/notification-delete.md' },
          ]
        },
        {
          text: 'Conversation',
          items: [
            { text: 'List', link: '/clients/api/message/conversation-list.md' },
            { text: 'Detail', link: '/clients/api/message/conversation-detail.md' },
            { text: 'Messages', link: '/clients/api/message/conversation-messages.md' },
            { text: 'Pin Conversation', link: '/clients/api/message/conversation-pin.md' },
            { text: 'Read', link: '/clients/api/message/conversation-read.md' },
            { text: 'Delete', link: '/clients/api/message/conversation-delete.md' },
            { text: 'Send Message', link: '/clients/api/message/conversation-send.md' },
          ]
        },
      ]
    },
    {
      text: 'Group',
      collapsed: false,
      items: [
        { text: 'Tree List', link: '/clients/api/group/tree.md' },
        { text: 'List', link: '/clients/api/group/list.md' },
        { text: 'Detail', link: '/clients/api/group/detail.md' },
        { text: 'Creator', link: '/clients/api/group/creator.md' },
        { text: 'Admins', link: '/clients/api/group/admins.md' },
        { text: 'Interaction Users', link: '/clients/api/group/interaction.md' },
      ]
    },
    {
      text: 'Hashtag',
      collapsed: false,
      items: [
        { text: 'List', link: '/clients/api/hashtag/list.md' },
        { text: 'Detail', link: '/clients/api/hashtag/detail.md' },
        { text: 'Interaction Users', link: '/clients/api/hashtag/interaction.md' },
      ]
    },
    {
      text: 'Geotag',
      collapsed: false,
      items: [
        { text: 'List', link: '/clients/api/geotag/list.md' },
        { text: 'Detail', link: '/clients/api/geotag/detail.md' },
        { text: 'Interaction Users', link: '/clients/api/geotag/interaction.md' },
      ]
    },
    {
      text: 'Post',
      collapsed: false,
      items: [
        { text: 'List', link: '/clients/api/post/list.md' },
        { text: 'List by Timelines', link: '/clients/api/post/timelines.md' },
        { text: 'List by Nearby', link: '/clients/api/post/nearby.md' },
        { text: 'Detail', link: '/clients/api/post/detail.md' },
        { text: 'Interaction Users', link: '/clients/api/post/interaction.md' },
        { text: 'Associated Users', link: '/clients/api/post/users.md' },
        { text: 'Quote It List', link: '/clients/api/post/quotes.md' },
        { text: 'Histories', link: '/clients/api/post/histories.md' },
        { text: 'History Detail', link: '/clients/api/post/history-detail.md' },
        { text: 'Delete', link: '/clients/api/post/delete.md' },
      ]
    },
    {
      text: 'Comment',
      collapsed: false,
      items: [
        { text: 'List', link: '/clients/api/comment/list.md' },
        { text: 'List by Timelines', link: '/clients/api/comment/timelines.md' },
        { text: 'List by Nearby', link: '/clients/api/comment/nearby.md' },
        { text: 'Detail', link: '/clients/api/comment/detail.md' },
        { text: 'Interaction Users', link: '/clients/api/comment/interaction.md' },
        { text: 'Histories', link: '/clients/api/comment/histories.md' },
        { text: 'History Detail', link: '/clients/api/comment/history-detail.md' },
        { text: 'Delete', link: '/clients/api/comment/delete.md' },
      ]
    },
    {
      text: 'Editor',
      collapsed: false,
      items: [
        { text: 'Editor Configs', link: '/clients/api/editor/configs.md' },
        { text: 'Quick Publish', link: '/clients/api/editor/publish.md' },
        { text: 'Edit Post or Comment', link: '/clients/api/editor/edit.md' },
        { text: 'Draft: Create', link: '/clients/api/editor/draft-create.md' },
        { text: 'Draft: List', link: '/clients/api/editor/draft-list.md' },
        { text: 'Draft: Detail', link: '/clients/api/editor/draft-detail.md' },
        { text: 'Draft: Update', link: '/clients/api/editor/draft-update.md' },
        { text: 'Draft: Submit Publish', link: '/clients/api/editor/draft-publish.md' },
        { text: 'Draft: Recall', link: '/clients/api/editor/draft-recall.md' },
        { text: 'Draft: Delete', link: '/clients/api/editor/draft-delete.md' },
      ]
    },
    {
      text: 'Search',
      collapsed: false,
      items: [
        { text: 'Users', link: '/clients/api/search/users.md' },
        { text: 'Groups', link: '/clients/api/search/groups.md' },
        { text: 'Hashtags', link: '/clients/api/search/hashtags.md' },
        { text: 'Geotags', link: '/clients/api/search/geotags.md' },
        { text: 'Posts', link: '/clients/api/search/posts.md' },
        { text: 'Comments', link: '/clients/api/search/comments.md' },
      ]
    },
  ]
}

// sidebarReference
function sidebarReference() {
  return [
    {
      text: 'Reference',
      items: [
        { text: 'Introduction', link: '/clients/reference/' },
        { text: 'Error Codes', link: '/clients/reference/error-codes.md' },
        { text: 'Headers', link: '/clients/reference/headers.md' },
        { text: 'Login', link: '/clients/reference/login.md' },
        {
          text: 'Global Configs',
          collapsed: false,
          items: [
            { text: 'Config Items', link: '/clients/reference/configs.md' },
            { text: 'Language Pack', link: '/clients/reference/language-pack.md' },
            { text: 'Cache', link: '/clients/reference/cache.md' },
          ]
        },
        {
          text: 'Common Data Structure',
          collapsed: false,
          items: [
            { text: 'Account', link: '/clients/reference/data/account.md' },
            { text: 'User', link: '/clients/reference/data/user.md' },
            { text: 'Group', link: '/clients/reference/data/group.md' },
            { text: 'Hashtag', link: '/clients/reference/data/hashtag.md' },
            { text: 'Geotag', link: '/clients/reference/data/geotag.md' },
            { text: 'Post', link: '/clients/reference/data/post.md' },
            { text: 'Comment', link: '/clients/reference/data/comment.md' },
            { text: 'Draft', link: '/clients/reference/data/draft.md' },
            { text: 'File', link: '/clients/reference/data/file.md' },
            { text: 'Extends', link: '/clients/reference/data/extends.md' },
          ]
        },
        {
          text: 'Callback',
          collapsed: false,
          items: [
            { text: 'Usage', link: '/clients/reference/callback/' },
            { text: 'Path Variables', link: '/clients/reference/callback/variables.md' },
            { text: 'Make Access Token', link: '/clients/reference/callback/access-token.md' },
          ]
        },
        {
          text: 'Dictionary Data',
          collapsed: false,
          items: [
            { text: 'Platforms', link: '/clients/reference/dictionary/platforms.md' },
            { text: 'Maps', link: '/clients/reference/dictionary/maps.md' },
          ]
        },
      ]
    }
  ]
}

// sidebarSdk
function sidebarSdk() {
  return [
    { text: 'Resources', link: '/clients/sdk/' },
    {
      text: 'Theme',
      items: [
        { text: 'Introduction', link: '/clients/sdk/theme/' },
        { text: 'Structure', link: '/clients/sdk/theme/structure.md' },
        { text: 'API', link: '/clients/sdk/theme/api.md' },
        { text: 'Functions', link: '/clients/sdk/theme/functions.md' },
        { text: 'App Extensions', link: '/clients/sdk/theme/extensions.md' },
        { text: 'Theme Settings', link: '/clients/sdk/theme/settings.md' },
      ]
    },
    {
      text: 'WeChat Mini Program',
      items: [
        { text: 'Introduction', link: '/clients/sdk/wechat/' },
        { text: 'API', link: '/clients/sdk/wechat/api.md' },
        { text: 'Functions', link: '/clients/sdk/wechat/functions.md' },
        { text: 'App Extensions', link: '/clients/sdk/wechat/extensions.md' },
        { text: 'Editor', link: '/clients/sdk/wechat/editor.md' },
        { text: 'Toolkit', link: '/clients/sdk/wechat/toolkit.md' },
      ]
    }
  ]
}
