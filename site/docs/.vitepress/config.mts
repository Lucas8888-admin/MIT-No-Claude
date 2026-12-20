import { defineConfig } from 'vitepress'

const SITE_URL = 'https://mnc.moespark.dev'
const GITHUB_URL = 'https://github.com/Lucas8888-admin/MIT-No-Claude'

const enSidebar = [
  {
    text: 'The License',
    items: [
      { text: 'License 2.0 (draft)', link: '/license/2.0' },
      { text: 'Version history', link: '/versions' }
    ]
  },
  {
    text: 'Use and compliance',
    items: [
      { text: 'FAQ', link: '/faq' },
      { text: 'Compliance guide', link: '/compliance' },
      { text: 'Exception policy', link: '/exceptions' },
      { text: 'Written authorization template', link: '/exceptions/template' }
    ]
  },
  {
    text: 'Project',
    items: [
      { text: 'Project overview', link: '/project' },
      { text: 'Changelog', link: '/changelog' }
    ]
  }
]

const zhSidebar = [
  {
    text: '许可证',
    items: [
      { text: '许可证 2.0（草案）', link: '/zh-cn/license/2.0' },
      { text: '版本历史', link: '/zh-cn/versions' }
    ]
  },
  {
    text: '使用与合规',
    items: [
      { text: '常见问题', link: '/zh-cn/faq' },
      { text: '合规指引', link: '/zh-cn/compliance' },
      { text: '例外政策', link: '/zh-cn/exceptions' },
      { text: '书面授权模板', link: '/zh-cn/exceptions/template' }
    ]
  },
  {
    text: '项目',
    items: [
      { text: '项目概览', link: '/zh-cn/project' },
      { text: '变更日志', link: '/zh-cn/changelog' }
    ]
  }
]

const enNav = [
  { text: 'License', link: '/license/2.0' },
  { text: 'FAQ', link: '/faq' },
  { text: 'Compliance', link: '/compliance' },
  { text: 'Exceptions', link: '/exceptions' },
  { text: 'Versions', link: '/versions' }
]

const zhNav = [
  { text: '许可证', link: '/zh-cn/license/2.0' },
  { text: '常见问题', link: '/zh-cn/faq' },
  { text: '合规指引', link: '/zh-cn/compliance' },
  { text: '例外政策', link: '/zh-cn/exceptions' },
  { text: '版本', link: '/zh-cn/versions' }
]

const rootSearchTranslations = {
  button: {
    buttonText: 'Search',
    buttonAriaLabel: 'Search'
  },
  modal: {
    noResultsText: 'No results found for',
    resetButtonTitle: 'Reset search',
    footer: {
      selectText: 'to select',
      navigateText: 'to navigate',
      closeText: 'to close'
    }
  }
}

const zhSearchTranslations = {
  button: {
    buttonText: '搜索',
    buttonAriaLabel: '搜索'
  },
  modal: {
    noResultsText: '未找到相关结果：',
    resetButtonTitle: '清除查询',
    footer: {
      selectText: '选择',
      navigateText: '切换',
      closeText: '关闭'
    }
  }
}

/** Site route for a source-relative Markdown file. */
function routeFor(prefix: string, relativePath: string): string {
  if (relativePath === 'index.md') return prefix
  const bare = relativePath.replace(/\.md$/, '').replace(/\/?index$/, '/')
  return prefix + bare
}

export default defineConfig({
  title: 'MIT-No-Claude License',
  titleTemplate: ':title · MIT-No-Claude License',
  description:
    'The MIT-No-Claude License 2.0 lets anyone use, modify, and commercialize the work, but use with Claude requires prior written authorization.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: false,
  appearance: false,
  sitemap: {
    hostname: SITE_URL
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#f7f1e3' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'MIT-No-Claude License' }],
    ['meta', { name: 'twitter:card', content: 'summary' }]
  ],
  transformHead({ pageData }) {
    const relativePath = pageData.relativePath
    const isZh = relativePath.startsWith('zh-cn/')
    const bare = isZh ? relativePath.slice('zh-cn/'.length) : relativePath
    const enRoute = routeFor('/', bare)
    const zhRoute = routeFor('/zh-cn/', bare)
    const selfRoute = isZh ? zhRoute : enRoute
    const tags = [
      ['link', { rel: 'canonical', href: SITE_URL + selfRoute }],
      ['link', { rel: 'alternate', hreflang: 'en', href: SITE_URL + enRoute }],
      ['link', { rel: 'alternate', hreflang: 'zh-CN', href: SITE_URL + zhRoute }],
      ['link', { rel: 'alternate', hreflang: 'x-default', href: SITE_URL + enRoute }],
      ['meta', { property: 'og:url', content: SITE_URL + selfRoute }]
    ]
    return tags
  },
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'MIT-No-Claude',
    nav: enNav,
    sidebar: enSidebar,
    socialLinks: [{ icon: 'github', link: GITHUB_URL }],
    search: {
      provider: 'local',
      options: {
        locales: {
          root: { translations: rootSearchTranslations },
          'zh-cn': { translations: zhSearchTranslations }
        }
      }
    },
    editLink: false,
    outline: {
      level: [2, 3],
      label: 'On this page'
    },
    docFooter: {
      prev: 'Previous page',
      next: 'Next page'
    },
    returnToTopLabel: 'Return to top',
    sidebarMenuLabel: 'Menu',
    langMenuLabel: 'Language',
    footer: {
      message:
        'Source-available, not OSI-approved open source. Version 2.0 is a draft specification for legal review and is not legal advice.',
      copyright: '© 2026 Lucas8888-admin · MIT-No-Claude License project'
    }
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      link: '/'
    },
    'zh-cn': {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh-cn/',
      title: 'MIT-No-Claude 许可证',
      titleTemplate: ':title · MIT-No-Claude 许可证',
      description:
        'MIT-No-Claude 许可证 2.0 允许任何人使用、修改与商业化作品，但使用 Claude 须经版权所有者事先书面授权。',
      themeConfig: {
        siteTitle: 'MIT-No-Claude',
        nav: zhNav,
        sidebar: zhSidebar,
        outline: {
          level: [2, 3],
          label: '本页目录'
        },
        docFooter: {
          prev: '上一页',
          next: '下一页'
        },
        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '菜单',
        langMenuLabel: '语言',
        footer: {
          message:
            '源代码可见，非 OSI 认可的开源许可证。2.0 版为供法律审查的草案，不构成法律意见。',
          copyright: '© 2026 Lucas8888-admin · MIT-No-Claude 许可证项目'
        }
      }
    }
  }
})
