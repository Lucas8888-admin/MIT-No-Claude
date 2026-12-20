#!/usr/bin/env node
// Copies the repository's canonical Markdown documents into the website
// source tree, adding front matter and rewriting repository-relative links to
// site routes. Run before `vitepress dev` / `vitepress build`.
//
// The root documents remain the single source of truth. Generated pages are
// excluded from version control (see .gitignore).

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const repoRoot = resolve(here, '../..')
const docsRoot = resolve(here, '../docs')
const GITHUB = 'https://github.com/Lucas8888-admin/MIT-No-Claude'

/**
 * Repository-relative link targets used by the root documents.
 * Everything else that is not an absolute URL, an anchor, or an in-page link
 * is reported as an error so that a new document cannot silently ship a
 * broken link.
 */
const LINK_MAP = {
  LICENSE: '/license/2.0',
  'LICENSE.zh-CN.md': '/zh-cn/license/2.0',
  'FAQ.md': '/faq',
  'FAQ.zh-CN.md': '/zh-cn/faq',
  'COMPLIANCE.md': '/compliance',
  'COMPLIANCE.zh-CN.md': '/zh-cn/compliance',
  'EXCEPTIONS.md': '/exceptions',
  'EXCEPTIONS.zh-CN.md': '/zh-cn/exceptions',
  'EXCEPTION-GRANT-TEMPLATE.md': '/exceptions/template',
  'CHANGELOG.md': '/changelog',
  'CHANGELOG.zh-CN.md': '/zh-cn/changelog',
  'README.md': '/project',
  'README.zh-CN.md': '/zh-cn/project',
  VERSION: '/versions',
  'archive/1.1/LICENSE': `${GITHUB}/blob/v1.1/LICENSE`,
  'archive/1.1/LICENSE.zh-CN.md': `${GITHUB}/blob/v1.1/LICENSE.zh-CN.md`,
  'archive/1.1/': `${GITHUB}/tree/v1.1`,
  'archive/1.1': `${GITHUB}/tree/v1.1`
}

const pages = [
  {
    src: 'LICENSE',
    dest: 'license/2.0.md',
    title: 'MIT-No-Claude License 2.0',
    description:
      'Full text of the MIT-No-Claude License 2.0 (MNC-2.0), a source-available license that permits general software use and restricts use with Claude.'
  },
  {
    src: 'LICENSE.zh-CN.md',
    dest: 'zh-cn/license/2.0.md',
    title: 'MIT-No-Claude 许可证 2.0（中文参考译本）',
    description:
      'MIT-No-Claude 许可证 2.0（MNC-2.0）中文参考译本：允许一般软件用途，使用 Claude 须经书面授权。'
  },
  {
    src: 'FAQ.md',
    dest: 'faq.md',
    h1: 'Frequently Asked Questions',
    title: 'Frequently Asked Questions',
    description:
      'Answers to common questions about the MIT-No-Claude License 2.0: scope, Claude, other AI systems, commercial use, exceptions, and termination.'
  },
  {
    src: 'FAQ.zh-CN.md',
    dest: 'zh-cn/faq.md',
    h1: '常见问题',
    title: '常见问题',
    description: '关于 MIT-No-Claude 许可证 2.0 的常见问题：适用范围、Claude、其他 AI、商业使用、例外与终止。'
  },
  {
    src: 'COMPLIANCE.md',
    dest: 'compliance.md',
    h1: 'Compliance Guide',
    title: 'Compliance Guide',
    description:
      'Practical compliance steps for adopters and distributors of software licensed under the MIT-No-Claude License 2.0.'
  },
  {
    src: 'COMPLIANCE.zh-CN.md',
    dest: 'zh-cn/compliance.md',
    h1: '合规指引',
    title: '合规指引',
    description: 'MIT-No-Claude 许可证 2.0 使用方与再分发方的合规实务步骤。'
  },
  {
    src: 'EXCEPTIONS.md',
    dest: 'exceptions.md',
    h1: 'Exception Policy',
    title: 'Exception Policy',
    description:
      'How to request a written authorization for use with Claude under the MIT-No-Claude License 2.0, and the policy that governs such requests.'
  },
  {
    src: 'EXCEPTIONS.zh-CN.md',
    dest: 'zh-cn/exceptions.md',
    h1: '例外政策',
    title: '例外政策',
    description: 'MIT-No-Claude 许可证 2.0 下使用 Claude 的书面授权申请流程与政策。'
  },
  {
    src: 'EXCEPTION-GRANT-TEMPLATE.md',
    dest: 'exceptions/template.md',
    h1: 'Written Authorization Template',
    title: 'Written Authorization Template',
    description:
      'Bilingual fill-in template for a Written Authorization permitting use with Claude under the MIT-No-Claude License 2.0.'
  },
  {
    src: 'EXCEPTION-GRANT-TEMPLATE.md',
    dest: 'zh-cn/exceptions/template.md',
    h1: '书面授权模板',
    title: '书面授权模板',
    description: 'MIT-No-Claude 许可证 2.0 下允许使用 Claude 的书面授权双语填写模板。'
  },
  {
    src: 'CHANGELOG.md',
    dest: 'changelog.md',
    h1: 'Changelog',
    title: 'Changelog',
    description: 'Version history of the MIT-No-Claude License, from 1.0 through 2.0 (draft).'
  },
  {
    src: 'CHANGELOG.zh-CN.md',
    dest: 'zh-cn/changelog.md',
    h1: '变更日志',
    title: '变更日志',
    description: 'MIT-No-Claude 许可证版本历史：1.0 至 2.0（草案）。'
  },
  {
    src: 'README.md',
    dest: 'project.md',
    h1: 'Project Overview',
    title: 'Project Overview',
    description:
      'Overview of the MIT-No-Claude License project: status, permissions, prohibited uses, version 2.0 changes, adoption steps, and documentation.'
  },
  {
    src: 'README.zh-CN.md',
    dest: 'zh-cn/project.md',
    h1: '项目概览',
    title: '项目概览',
    description: 'MIT-No-Claude 许可证项目概览：状态、许可权限、禁止用途、2.0 变更、采用步骤与文档。'
  }
]

const RELATIVE_TARGET = /^(?![a-z][a-z0-9+.-]*:|\/|#)/i
const INLINE_LINK = /(!?)\[([^\]]*)\]\(([^)\s]+)((?:\s+"[^"]*")?)\)/g
const errors = []
const mappedTargets = new Set()

function rewriteLinks(markdown, dest) {
  return markdown.replace(INLINE_LINK, (whole, bang, label, target, title) => {
    if (bang) return whole
    const hashIndex = target.indexOf('#')
    const pathPart = hashIndex === -1 ? target : target.slice(0, hashIndex)
    const hash = hashIndex === -1 ? '' : target.slice(hashIndex)
    if (!RELATIVE_TARGET.test(pathPart)) return whole

    const mapped = LINK_MAP[pathPart]
    if (!mapped) {
      errors.push(`${dest}: unmapped relative link target "${pathPart}"`)
      return whole
    }
    mappedTargets.add(pathPart)
    return `[${label}](${mapped}${hash}${title})`
  })
}

// The site uses short page headings for readability. The repository documents
// keep their full headings; only the rendered site page is normalized. The
// license pages retain their official instrument title.
function replaceHeading(markdown, h1) {
  if (!h1) return markdown
  const match = markdown.match(/^# .*$/m)
  if (!match) throw new Error(`replaceHeading: no H1 found for ${h1}`)
  if (match[0] === `# ${h1}`) return markdown
  return markdown.replace(/^# .*$/m, `# ${h1}`)
}

function frontMatter({ title, description }) {
  // Long legal documents keep the outline to top-level sections. Listing every
  // definition or FAQ question in the aside would bury the document text.
  return `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\noutline: [2, 2]\n---\n\n`
}

for (const page of pages) {
  const source = await readFile(resolve(repoRoot, page.src), 'utf8')
  const body = rewriteLinks(replaceHeading(source, page.h1), page.dest)
  const output = frontMatter(page) + body
  const outPath = resolve(docsRoot, page.dest)
  await mkdir(dirname(outPath), { recursive: true })
  await writeFile(outPath, output, 'utf8')
}

if (errors.length > 0) {
  console.error('sync-content: unmapped relative links found:')
  for (const error of errors) console.error(`  - ${error}`)
  process.exitCode = 1
} else {
  console.log(
    `sync-content: wrote ${pages.length} pages; mapped ${mappedTargets.size} relative link targets`
  )
}
