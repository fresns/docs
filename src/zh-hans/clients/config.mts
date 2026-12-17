import { defineAdditionalConfig } from 'vitepress'
import { ecosystemZhHans } from '../../.vitepress/ecosystem.mts'

export default defineAdditionalConfig({
  title: 'Fresns 客户端开发文档',
  description: 'Fresns 是一套社交网络服务产品解决方案，专为跨平台而打造的通用型社区产品，支持灵活多样的内容形态，可以满足多种运营场景，符合时代潮流，更开放且更易于二次开发。',

  themeConfig: {
    nav: [
      { text: '指南', link: '/zh-hans/clients/guide/', activeMatch: '^/zh-hans/clients/guide/' },
      { text: 'API', link: '/zh-hans/clients/api/', activeMatch: '^/zh-hans/clients/api/' },
      { text: '参考', link: '/zh-hans/clients/reference/', activeMatch: '^/zh-hans/clients/reference/' },
      { text: 'SDK', link: '/zh-hans/clients/sdk/', activeMatch: '^/zh-hans/clients/sdk/' },
      ecosystemZhHans,
    ],

    sidebar: {
      '/zh-hans/clients/guide/': sidebarGuide(),
      '/zh-hans/clients/api/': sidebarApi(),
      '/zh-hans/clients/reference/': sidebarReference(),
      '/zh-hans/clients/sdk/': sidebarSdk(),
    },
  },
})

// sidebarGuide
function sidebarGuide() {
  return [
    {
      text: '指南',
      items: [
        { text: '介绍', link: '/zh-hans/clients/guide/' },
        { text: '产品理念', link: '/zh-hans/clients/guide/idea.md' },
        { text: '使用方向', link: '/zh-hans/clients/guide/directions.md' },
        { text: '更新日志', link: '/zh-hans/clients/guide/changelog.md' },
      ]
    }
  ]
}

// sidebarApi
function sidebarApi() {
  return [
    { text: 'API 总览', link: '/zh-hans/clients/api/' },
    {
      text: '全局配置',
      collapsed: false,
      items: [
        { text: '客户端状态', link: '/zh-hans/clients/api/global/status.md' },
        { text: '配置信息', link: '/zh-hans/clients/api/global/configs.md' },
        { text: '语言包信息', link: '/zh-hans/clients/api/global/language-pack.md' },
        { text: '扩展频道', link: '/zh-hans/clients/api/global/channels.md' },
        { text: '扩展档案', link: '/zh-hans/clients/api/global/archives.md' },
        { text: '内容类型', link: '/zh-hans/clients/api/global/content-types.md' },
        { text: '用户角色', link: '/zh-hans/clients/api/global/roles.md' },
        { text: '表情图', link: '/zh-hans/clients/api/global/stickers.md' },
      ]
    },
    {
      text: '公共业务',
      collapsed: false,
      items: [
        { text: 'IP 信息', link: '/zh-hans/clients/api/common/ip-info.md' },
        { text: '输入提示信息', link: '/zh-hans/clients/api/common/input-tips.md' },
        { text: '命令字请求', link: '/zh-hans/clients/api/common/cmd-word.md' },
        { text: '文件: 生成 S3 上传令牌', link: '/zh-hans/clients/api/common/file-upload-token.md' },
        { text: '文件: 上传文件', link: '/zh-hans/clients/api/common/file-upload.md' },
        { text: '文件: 更新文件信息', link: '/zh-hans/clients/api/common/file-update.md' },
        { text: '文件: 文件下载链接', link: '/zh-hans/clients/api/common/file-link.md' },
        { text: '文件: 下载过文件的用户', link: '/zh-hans/clients/api/common/file-users.md' },
      ]
    },
    {
      text: '账号',
      collapsed: false,
      items: [
        { text: '账号登录', link: '/zh-hans/clients/api/account/login.md' },
        { text: '退出登录', link: '/zh-hans/clients/api/account/logout.md' },
        { text: '获取账号详情', link: '/zh-hans/clients/api/account/detail.md' },
        { text: '钱包交易记录', link: '/zh-hans/clients/api/account/wallet-records.md' },
      ]
    },
    {
      text: '用户',
      collapsed: false,
      items: [
        {
          text: '功能',
          items: [
            { text: '用户登录', link: '/zh-hans/clients/api/user/login.md' },
            { text: '用户概览', link: '/zh-hans/clients/api/user/overview.md' },
            { text: '用户扩展分值记录', link: '/zh-hans/clients/api/user/extcredits-records.md' },
            { text: '修改用户资料', link: '/zh-hans/clients/api/user/update-profile.md' },
            { text: '更新设置信息', link: '/zh-hans/clients/api/user/update-setting.md' },
            { text: '操作标记', link: '/zh-hans/clients/api/user/mark.md' },
            { text: '更新标记备注', link: '/zh-hans/clients/api/user/mark-note.md' },
            { text: '操作扩展交互', link: '/zh-hans/clients/api/user/extend-action.md' },
          ]
        },
        {
          text: '互动',
          items: [
            { text: '获取用户[列表]', link: '/zh-hans/clients/api/user/list.md' },
            { text: '获取用户[详情]', link: '/zh-hans/clients/api/user/detail.md' },
            { text: '获取用户[详情] 认识的关注者', link: '/zh-hans/clients/api/user/followers-you-follow.md' },
            { text: '获取用户[详情] 互动列表', link: '/zh-hans/clients/api/user/interaction.md' },
            { text: '获取用户[详情] 标记列表', link: '/zh-hans/clients/api/user/mark-list.md' },
          ]
        },
      ]
    },
    {
      text: '消息',
      collapsed: false,
      items: [
        {
          text: '通知',
          items: [
            { text: '获取消息列表', link: '/zh-hans/clients/api/message/notification-list.md' },
            { text: '更新阅读状态', link: '/zh-hans/clients/api/message/notification-read.md' },
            { text: '删除消息', link: '/zh-hans/clients/api/message/notification-delete.md' },
          ]
        },
        {
          text: '对话',
          items: [
            { text: '获取对话列表', link: '/zh-hans/clients/api/message/conversation-list.md' },
            { text: '获取对话详情', link: '/zh-hans/clients/api/message/conversation-detail.md' },
            { text: '获取消息列表', link: '/zh-hans/clients/api/message/conversation-messages.md' },
            { text: '置顶对话', link: '/zh-hans/clients/api/message/conversation-pin.md' },
            { text: '更新阅读状态', link: '/zh-hans/clients/api/message/conversation-read.md' },
            { text: '删除对话或消息', link: '/zh-hans/clients/api/message/conversation-delete.md' },
            { text: '发送消息', link: '/zh-hans/clients/api/message/conversation-send.md' },
          ]
        },
      ]
    },
    {
      text: '小组',
      collapsed: false,
      items: [
        { text: '获取小组[列表] 树结构', link: '/zh-hans/clients/api/group/tree.md' },
        { text: '获取小组[列表]', link: '/zh-hans/clients/api/group/list.md' },
        { text: '获取小组[详情]', link: '/zh-hans/clients/api/group/detail.md' },
        { text: '获取小组[详情] 创建者', link: '/zh-hans/clients/api/group/creator.md' },
        { text: '获取小组[详情] 管理员', link: '/zh-hans/clients/api/group/admins.md' },
        { text: '获取小组[详情] 互动列表', link: '/zh-hans/clients/api/group/interaction.md' },
      ]
    },
    {
      text: '话题',
      collapsed: false,
      items: [
        { text: '获取话题[列表]', link: '/zh-hans/clients/api/hashtag/list.md' },
        { text: '获取话题[详情]', link: '/zh-hans/clients/api/hashtag/detail.md' },
        { text: '获取话题[详情] 互动列表', link: '/zh-hans/clients/api/hashtag/interaction.md' },
      ]
    },
    {
      text: '地理',
      collapsed: false,
      items: [
        { text: '获取地理[列表]', link: '/zh-hans/clients/api/geotag/list.md' },
        { text: '获取地理[详情]', link: '/zh-hans/clients/api/geotag/detail.md' },
        { text: '获取地理[详情] 互动列表', link: '/zh-hans/clients/api/geotag/interaction.md' },
      ]
    },
    {
      text: '帖子',
      collapsed: false,
      items: [
        { text: '获取帖子[列表]', link: '/zh-hans/clients/api/post/list.md' },
        { text: '获取帖子[列表] 时间线', link: '/zh-hans/clients/api/post/timelines.md' },
        { text: '获取帖子[列表] 附近', link: '/zh-hans/clients/api/post/nearby.md' },
        { text: '获取帖子[详情]', link: '/zh-hans/clients/api/post/detail.md' },
        { text: '获取帖子[详情] 互动列表', link: '/zh-hans/clients/api/post/interaction.md' },
        { text: '获取帖子[详情] 附属用户列表', link: '/zh-hans/clients/api/post/users.md' },
        { text: '获取帖子[详情] 引用它的帖子列表', link: '/zh-hans/clients/api/post/quotes.md' },
        { text: '获取帖子[详情] 历史列表', link: '/zh-hans/clients/api/post/histories.md' },
        { text: '获取历史帖子[详情]', link: '/zh-hans/clients/api/post/history-detail.md' },
        { text: '删除帖子', link: '/zh-hans/clients/api/post/delete.md' },
      ]
    },
    {
      text: '评论',
      collapsed: false,
      items: [
        { text: '获取评论[列表]', link: '/zh-hans/clients/api/comment/list.md' },
        { text: '获取评论[列表] 时间线', link: '/zh-hans/clients/api/comment/timelines.md' },
        { text: '获取评论[列表] 附近', link: '/zh-hans/clients/api/comment/nearby.md' },
        { text: '获取评论[详情]', link: '/zh-hans/clients/api/comment/detail.md' },
        { text: '获取评论[详情] 互动列表', link: '/zh-hans/clients/api/comment/interaction.md' },
        { text: '获取评论[详情] 历史列表', link: '/zh-hans/clients/api/comment/histories.md' },
        { text: '获取历史评论[详情]', link: '/zh-hans/clients/api/comment/history-detail.md' },
        { text: '删除评论', link: '/zh-hans/clients/api/comment/delete.md' },
      ]
    },
    {
      text: '编辑器',
      collapsed: false,
      items: [
        { text: '编辑器配置信息', link: '/zh-hans/clients/api/editor/configs.md' },
        { text: '直接发表', link: '/zh-hans/clients/api/editor/publish.md' },
        { text: '编辑帖子或评论', link: '/zh-hans/clients/api/editor/edit.md' },
        { text: '草稿: 创建', link: '/zh-hans/clients/api/editor/draft-create.md' },
        { text: '草稿: 列表', link: '/zh-hans/clients/api/editor/draft-list.md' },
        { text: '草稿: 详情', link: '/zh-hans/clients/api/editor/draft-detail.md' },
        { text: '草稿: 更新', link: '/zh-hans/clients/api/editor/draft-update.md' },
        { text: '草稿: 提交发表（或审核）', link: '/zh-hans/clients/api/editor/draft-publish.md' },
        { text: '草稿: 撤回审核中草稿', link: '/zh-hans/clients/api/editor/draft-recall.md' },
        { text: '草稿: 删除', link: '/zh-hans/clients/api/editor/draft-delete.md' },
      ]
    },
    {
      text: '搜索',
      collapsed: false,
      items: [
        { text: '用户', link: '/zh-hans/clients/api/search/users.md' },
        { text: '小组', link: '/zh-hans/clients/api/search/groups.md' },
        { text: '话题', link: '/zh-hans/clients/api/search/hashtags.md' },
        { text: '地理', link: '/zh-hans/clients/api/search/geotags.md' },
        { text: '帖子', link: '/zh-hans/clients/api/search/posts.md' },
        { text: '评论', link: '/zh-hans/clients/api/search/comments.md' },
      ]
    },
  ]
}

// sidebarReference
function sidebarReference() {
  return [
    {
      text: '参考',
      items: [
        { text: '介绍', link: '/zh-hans/clients/reference/' },
        { text: '状态码', link: '/zh-hans/clients/reference/error-codes.md' },
        { text: '请求标头', link: '/zh-hans/clients/reference/headers.md' },
        { text: '登录流程', link: '/zh-hans/clients/reference/login.md' },
        {
          text: '全局配置',
          collapsed: false,
          items: [
            { text: '配置项', link: '/zh-hans/clients/reference/configs.md' },
            { text: '语言包', link: '/zh-hans/clients/reference/language-pack.md' },
            { text: '缓存', link: '/zh-hans/clients/reference/cache.md' },
          ]
        },
        {
          text: '通用数据结构',
          collapsed: false,
          items: [
            { text: '账户', link: '/zh-hans/clients/reference/data/account.md' },
            { text: '用户', link: '/zh-hans/clients/reference/data/user.md' },
            { text: '小组', link: '/zh-hans/clients/reference/data/group.md' },
            { text: '话题', link: '/zh-hans/clients/reference/data/hashtag.md' },
            { text: '地理', link: '/zh-hans/clients/reference/data/geotag.md' },
            { text: '帖子', link: '/zh-hans/clients/reference/data/post.md' },
            { text: '评论', link: '/zh-hans/clients/reference/data/comment.md' },
            { text: '草稿', link: '/zh-hans/clients/reference/data/draft.md' },
            { text: '文件', link: '/zh-hans/clients/reference/data/file.md' },
            { text: '扩展', link: '/zh-hans/clients/reference/data/extends.md' },
          ]
        },
        {
          text: '扩展回调',
          collapsed: false,
          items: [
            { text: '使用流程', link: '/zh-hans/clients/reference/callback/' },
            { text: '路径变量名', link: '/zh-hans/clients/reference/callback/variables.md' },
            { text: '生成访问令牌', link: '/zh-hans/clients/reference/callback/access-token.md' },
          ]
        },
        {
          text: '字典数据',
          collapsed: false,
          items: [
            { text: '终端平台编号', link: '/zh-hans/clients/reference/dictionary/platforms.md' },
            { text: '地图服务商编号', link: '/zh-hans/clients/reference/dictionary/maps.md' },
          ]
        },
      ]
    }
  ]
}

// sidebarSdk
function sidebarSdk() {
  return [
    { text: '开发资源', link: '/zh-hans/clients/sdk/' },
    {
      text: '主题',
      items: [
        { text: '介绍', link: '/zh-hans/clients/sdk/theme/' },
        { text: '结构', link: '/zh-hans/clients/sdk/theme/structure.md' },
        { text: 'API', link: '/zh-hans/clients/sdk/theme/api.md' },
        { text: '功能函数', link: '/zh-hans/clients/sdk/theme/functions.md' },
        { text: '插件扩展', link: '/zh-hans/clients/sdk/theme/extensions.md' },
        { text: '设置功能', link: '/zh-hans/clients/sdk/theme/settings.md' },
      ]
    },
    {
      text: '微信小程序',
      items: [
        { text: '介绍', link: '/zh-hans/clients/sdk/wechat/' },
        { text: 'API', link: '/zh-hans/clients/sdk/wechat/api.md' },
        { text: '功能函数', link: '/zh-hans/clients/sdk/wechat/functions.md' },
        { text: '插件扩展', link: '/zh-hans/clients/sdk/wechat/extensions.md' },
        { text: '编辑器', link: '/zh-hans/clients/sdk/wechat/editor.md' },
        { text: '工具包', link: '/zh-hans/clients/sdk/wechat/toolkit.md' },
      ]
    }
  ]
}
