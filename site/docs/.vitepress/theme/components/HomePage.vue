<script setup>
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps({
  lang: {
    type: String,
    default: 'en'
  }
})

const zh = computed(() => props.lang === 'zh')

const en = {
  badge: 'Version 2.0 · Draft specification',
  title: 'Permissive for software.',
  titleAccent: 'Restricted for Claude.',
  lede: 'The MIT-No-Claude License 2.0 lets anyone use, modify, and commercialize the work. Its defining restriction: use with Claude requires prior written authorization from the Copyright Holder.',
  primary: 'Read the license',
  secondary: 'Compliance guide',
  tertiary: 'Questions and answers',
  note: 'English is the primary text. A Chinese reference translation is provided.',
  verdictLabel: 'Summary of permissions',
  verdictEyebrow: 'The short answer',
  seal: '§ 2.0',
  verdict: [
    {
      title: 'Ordinary software use',
      status: 'Allowed',
      tone: 'allowed',
      text: 'Personal, internal, academic, and commercial use, modification, and redistribution, subject to the license terms.'
    },
    {
      title: 'Other AI systems',
      status: 'Allowed',
      tone: 'allowed',
      text: 'Non-Claude AI tools are permitted, including the non-Claude portion of a mixed tool.'
    },
    {
      title: 'Use with Claude',
      status: 'Authorization required',
      tone: 'restricted',
      text: 'All Claude products, models, APIs, clients, and third-party integrations that invoke Claude.'
    }
  ],
  scopeEyebrow: 'Scope',
  scopeTitle: 'What counts as Claude',
  scopeLede:
    'The definition is deliberately broad. It covers Anthropic-operated products and much more, and it is not limited to a single brand name.',
  scope: [
    {
      num: '01',
      title: 'Products and models',
      text: 'Claude-branded products, model families and derivatives, including preview, experimental, internal, unreleased, and successor models.'
    },
    {
      num: '02',
      title: 'Every interface',
      text: 'API and developer services, desktop, web, mobile, command-line, IDE, and browser applications.'
    },
    {
      num: '03',
      title: 'Every deployment',
      text: 'Hosted, self-hosted, embedded, and local deployments. The channel or hosting arrangement does not change the result.'
    },
    {
      num: '04',
      title: 'Third-party integrations',
      text: 'Tools and services that invoke Claude, including through routing or another service.'
    }
  ],
  readingEyebrow: 'Start reading',
  readingTitle: 'The documents',
  docs: [
    {
      kicker: 'The license',
      title: 'MIT-No-Claude License 2.0',
      text: 'The complete text: a preamble and fifteen sections.',
      path: '/license/2.0'
    },
    {
      kicker: 'Questions',
      title: 'Frequently asked questions',
      text: 'Fifty answers on scope, Claude, other AI, commercial use, and termination.',
      path: '/faq'
    },
    {
      kicker: 'Practical steps',
      title: 'Compliance guide',
      text: 'Checklists, tool-verification steps, authorization workflow, and release checks.',
      path: '/compliance'
    },
    {
      kicker: 'Written authorization',
      title: 'Exception policy',
      text: 'How to request permission, with a bilingual grant template.',
      path: '/exceptions'
    },
    {
      kicker: 'History',
      title: 'Version history',
      text: 'The 2.0 draft, the 1.1 archive, and the 1.0 release.',
      path: '/versions'
    },
    {
      kicker: 'Repository',
      title: 'Project overview',
      text: 'Status, adoption steps, and the repository map.',
      path: '/project'
    }
  ],
  noticeLead: 'Draft specification.',
  noticeText:
    ' Version 2.0 is published for legal review and is not legal advice. The license is source-available and is not an OSI-approved open-source license. Review it with counsel before adoption.',
  footerNote: 'MIT-No-Claude License project',
  footerLabel: 'Project links',
  footerLicense: 'License',
  footerGithub: 'GitHub'
}

const cn = {
  badge: '版本 2.0 · 草案',
  title: '对软件宽松，',
  titleAccent: '对 Claude 严格。',
  lede: 'MIT-No-Claude 许可证 2.0 允许任何人使用、修改并商业化作品。其核心限制是：与 Claude 一同使用，须经版权所有者事先书面授权。',
  primary: '阅读许可证',
  secondary: '合规指引',
  tertiary: '常见问题',
  note: '英文为原始文本，中文为参考译本。',
  verdictLabel: '许可结论摘要',
  verdictEyebrow: '结论速览',
  seal: '§ 2.0',
  verdict: [
    {
      title: '一般软件用途',
      status: '允许',
      tone: 'allowed',
      text: '在遵守许可证条款的前提下，可个人使用、修改、商业利用与再分发。'
    },
    {
      title: '其他 AI 系统',
      status: '允许',
      tone: 'allowed',
      text: '允许使用非 Claude 的 AI 工具，包括混合工具中不调用 Claude 的部分。'
    },
    {
      title: '与 Claude 一同使用',
      status: '需书面授权',
      tone: 'restricted',
      text: '全部 Claude 产品、模型、API、客户端及调用 Claude 的第三方集成。'
    }
  ],
  scopeEyebrow: '适用范围',
  scopeTitle: '什么算作 Claude',
  scopeLede: '该定义刻意从宽，不仅涵盖 Anthropic 自身运营的产品，也不限于单一品牌名称。',
  scope: [
    {
      num: '01',
      title: '产品与模型',
      text: 'Claude 品牌产品、模型系列及其衍生模型，包括预览、实验、内部、未发布与后续模型。'
    },
    {
      num: '02',
      title: '全部入口',
      text: 'API 与开发者服务、桌面、网页、移动、命令行、IDE 与浏览器应用。'
    },
    {
      num: '03',
      title: '全部部署形态',
      text: '托管、自托管、嵌入式与本地部署。渠道或托管方式不影响结论。'
    },
    {
      num: '04',
      title: '第三方集成',
      text: '调用 Claude 的工具与服务，包括经由路由或其他服务间接调用。'
    }
  ],
  readingEyebrow: '开始阅读',
  readingTitle: '文档',
  docs: [
    {
      kicker: '许可证',
      title: 'MIT-No-Claude 许可证 2.0',
      text: '完整文本：前言与十五条。',
      path: '/license/2.0'
    },
    {
      kicker: '问答',
      title: '常见问题',
      text: '五十个问答，涵盖适用范围、Claude、其他 AI、商业使用与终止。',
      path: '/faq'
    },
    {
      kicker: '实务',
      title: '合规指引',
      text: '检查清单、工具核实步骤、授权流程与发布前检查。',
      path: '/compliance'
    },
    {
      kicker: '书面授权',
      title: '例外政策',
      text: '如何申请授权，以及配套的双语授权模板。',
      path: '/exceptions'
    },
    {
      kicker: '历史',
      title: '版本历史',
      text: '2.0 草案、1.1 归档与 1.0 首发。',
      path: '/versions'
    },
    {
      kicker: '仓库',
      title: '项目概览',
      text: '项目状态、采用步骤与仓库结构。',
      path: '/project'
    }
  ],
  noticeLead: '草案说明。',
  noticeText:
    ' 2.0 版为供法律审查的草案，不构成法律意见。本许可证属源代码可见许可证，并非 OSI 认可的开源许可证。采用前请由法律顾问审阅。',
  footerNote: 'MIT-No-Claude 许可证项目',
  footerLabel: '项目链接',
  footerLicense: '许可证',
  footerGithub: 'GitHub'
}

const c = computed(() => (zh.value ? cn : en))

function href(path) {
  if (path === '/') return withBase(zh.value ? '/zh-cn/' : '/')
  return withBase((zh.value ? '/zh-cn' : '') + path)
}
</script>

<template>
  <div class="mnc-home" :lang="zh ? 'zh-CN' : 'en'">
    <div class="hero-wrap">
      <div class="hero">
        <div class="hero-copy">
          <p class="badge">{{ c.badge }}</p>
          <h1>
            {{ c.title }}
            <em>{{ c.titleAccent }}</em>
          </h1>
          <p class="lede">{{ c.lede }}</p>
          <div class="actions">
            <a class="btn primary" :href="href('/license/2.0')">{{ c.primary }}</a>
            <a class="btn secondary" :href="href('/compliance')">{{ c.secondary }}</a>
            <a class="text-link" :href="href('/faq')">
              {{ c.tertiary }} <span aria-hidden="true">→</span>
            </a>
          </div>
          <p class="hero-note">{{ c.note }}</p>
        </div>

        <aside class="verdict" :aria-label="c.verdictLabel">
          <div class="verdict-head">
            <span class="eyebrow">{{ c.verdictEyebrow }}</span>
            <span class="seal" aria-hidden="true">{{ c.seal }}</span>
          </div>
          <div v-for="item in c.verdict" :key="item.title" class="verdict-item">
            <h2>{{ item.title }}</h2>
            <span class="chip" :class="item.tone">{{ item.status }}</span>
            <p>{{ item.text }}</p>
          </div>
        </aside>
      </div>
    </div>

    <section class="scope" aria-labelledby="mnc-scope-title">
      <div class="section-head">
        <span class="eyebrow">{{ c.scopeEyebrow }}</span>
        <h2 id="mnc-scope-title">{{ c.scopeTitle }}</h2>
        <p>{{ c.scopeLede }}</p>
      </div>
      <div class="cards">
        <article v-for="item in c.scope" :key="item.num" class="card">
          <span class="card-num" aria-hidden="true">{{ item.num }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </section>

    <section class="reading" aria-labelledby="mnc-reading-title">
      <div class="section-head">
        <span class="eyebrow">{{ c.readingEyebrow }}</span>
        <h2 id="mnc-reading-title">{{ c.readingTitle }}</h2>
      </div>
      <div class="doc-grid">
        <a v-for="doc in c.docs" :key="doc.path" class="doc-link" :href="href(doc.path)">
          <span class="doc-kicker">{{ doc.kicker }}</span>
          <h3>{{ doc.title }}</h3>
          <p>{{ doc.text }}</p>
          <span class="doc-arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>

    <div class="notice">
      <div class="notice-inner" role="note">
        <span class="notice-mark" aria-hidden="true">!</span>
        <p>
          <strong>{{ c.noticeLead }}</strong>{{ c.noticeText }}
        </p>
      </div>
    </div>

    <footer class="home-footer">
      <div class="footer-inner">
        <p class="footer-note">© 2026 Lucas8888-admin · {{ c.footerNote }}</p>
        <nav class="footer-links" :aria-label="c.footerLabel">
          <a :href="href('/license/2.0')">{{ c.footerLicense }}</a>
          <a href="https://github.com/Lucas8888-admin/MIT-No-Claude" rel="noopener">
            {{ c.footerGithub }}
          </a>
        </nav>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.mnc-home {
  background: var(--mnc-paper);
  color: var(--mnc-ink);
}

.mnc-home :focus-visible {
  outline: 2px solid var(--mnc-vermilion);
  outline-offset: 3px;
}

.hero-wrap {
  background:
    radial-gradient(900px 440px at 88% -18%, rgba(161, 53, 38, 0.09), transparent 65%),
    linear-gradient(180deg, #fcf8ee 0%, var(--mnc-paper) 100%);
  border-bottom: 1px solid var(--mnc-line);
}

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.18fr) minmax(340px, 0.82fr);
  gap: 56px;
  align-items: center;
  max-width: 1160px;
  margin: 0 auto;
  padding: 76px 32px 68px;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-family: var(--vp-font-family-base);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--mnc-vermilion);
}

.badge::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--mnc-vermilion);
}

.hero h1 {
  margin: 20px 0 0;
  font-family: var(--mnc-serif);
  font-size: clamp(2.55rem, 5.2vw, 4.3rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.025em;
}

.hero h1 em {
  display: block;
  font-style: normal;
  color: var(--mnc-vermilion);
}

.lede {
  max-width: 34em;
  margin: 26px 0 0;
  font-family: var(--mnc-serif);
  font-size: clamp(1.05rem, 1.35vw, 1.2rem);
  line-height: 1.72;
  color: var(--mnc-ink-soft);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
  margin-top: 34px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 0 22px;
  border: 1px solid transparent;
  border-radius: 2px;
  font-family: var(--vp-font-family-base);
  font-size: 14.5px;
  font-weight: 600;
  text-decoration: none;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.btn.primary {
  background: var(--mnc-vermilion);
  border-color: var(--mnc-vermilion);
  color: #fffdf7;
}

.btn.primary:hover {
  background: var(--mnc-vermilion-deep);
  border-color: var(--mnc-vermilion-deep);
}

.btn.secondary {
  background: rgba(255, 253, 247, 0.55);
  border-color: var(--mnc-line-strong);
  color: var(--mnc-ink);
}

.btn.secondary:hover {
  border-color: var(--mnc-vermilion);
  color: var(--mnc-vermilion);
}

.text-link {
  margin-left: 4px;
  padding-bottom: 2px;
  border-bottom: 1px solid var(--mnc-line-strong);
  font-family: var(--vp-font-family-base);
  font-size: 13.5px;
  font-weight: 600;
  color: var(--mnc-ink-soft);
  text-decoration: none;
}

.text-link:hover {
  border-color: var(--mnc-vermilion);
  color: var(--mnc-vermilion);
}

.hero-note {
  margin: 22px 0 0;
  font-family: var(--vp-font-family-base);
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--mnc-ink-soft);
}

.verdict {
  padding: 26px 26px 14px;
  border: 1px solid var(--mnc-line);
  border-top: 3px solid var(--mnc-vermilion);
  border-radius: 3px;
  background: var(--mnc-card);
  box-shadow: 0 20px 44px -30px rgba(60, 45, 20, 0.5);
}

.verdict-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--mnc-line);
}

.eyebrow {
  font-family: var(--vp-font-family-base);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--mnc-vermilion);
}

.seal {
  font-family: var(--mnc-serif);
  font-size: 13.5px;
  font-style: italic;
  color: var(--mnc-ink-soft);
}

.verdict-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 10px 14px;
  align-items: start;
  padding: 17px 0;
  border-bottom: 1px dashed var(--mnc-line);
}

.verdict-item:last-child {
  border-bottom: 0;
}

.verdict-item h2 {
  margin: 0;
  font-family: var(--mnc-serif);
  font-size: 1.06rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--mnc-ink);
}

.verdict-item p {
  grid-column: 1 / -1;
  margin: 0;
  font-family: var(--mnc-serif);
  font-size: 0.9rem;
  line-height: 1.62;
  color: var(--mnc-ink-soft);
}

.chip {
  display: inline-block;
  padding: 4px 9px;
  border: 1px solid;
  border-radius: 2px;
  font-family: var(--vp-font-family-base);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.05em;
  line-height: 1.3;
  text-align: center;
  text-transform: uppercase;
  white-space: nowrap;
}

.chip.allowed {
  border-color: rgba(79, 107, 58, 0.35);
  background: rgba(79, 107, 58, 0.09);
  color: #3f5a2e;
}

.chip.restricted {
  border-color: rgba(161, 53, 38, 0.38);
  background: rgba(161, 53, 38, 0.08);
  color: var(--mnc-vermilion-deep);
}

.scope,
.reading {
  max-width: 1160px;
  margin: 0 auto;
  padding: 74px 32px 0;
}

.section-head {
  max-width: 660px;
}

.section-head h2 {
  margin: 12px 0 0;
  font-family: var(--mnc-serif);
  font-size: clamp(1.85rem, 2.8vw, 2.4rem);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.015em;
}

.section-head > p {
  margin: 14px 0 0;
  font-family: var(--mnc-serif);
  font-size: 1.02rem;
  line-height: 1.7;
  color: var(--mnc-ink-soft);
}

.cards {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-top: 34px;
}

.card {
  padding: 22px 20px 24px;
  border: 1px solid var(--mnc-line);
  border-radius: 3px;
  background: rgba(255, 253, 247, 0.62);
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    transform 0.2s ease;
}

.card:hover {
  border-color: var(--mnc-line-strong);
  background: var(--mnc-card);
  transform: translateY(-2px);
}

.card-num {
  font-family: var(--mnc-serif);
  font-size: 12.5px;
  font-style: italic;
  letter-spacing: 0.06em;
  color: var(--mnc-vermilion);
}

.card h3 {
  margin: 15px 0 0;
  font-family: var(--mnc-serif);
  font-size: 1.06rem;
  font-weight: 600;
  line-height: 1.3;
}

.card p {
  margin: 9px 0 0;
  font-family: var(--mnc-serif);
  font-size: 0.9rem;
  line-height: 1.62;
  color: var(--mnc-ink-soft);
}

.doc-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 40px;
  margin-top: 34px;
  border-top: 1px solid var(--mnc-line);
}

.doc-link {
  position: relative;
  display: block;
  padding: 22px 38px 22px 0;
  border-bottom: 1px solid var(--mnc-line);
  color: inherit;
  text-decoration: none;
}

.doc-kicker {
  display: block;
  font-family: var(--vp-font-family-base);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--mnc-vermilion);
}

.doc-link h3 {
  margin: 8px 0 0;
  font-family: var(--mnc-serif);
  font-size: 1.24rem;
  font-weight: 600;
  line-height: 1.3;
  transition: color 0.18s ease;
}

.doc-link p {
  margin: 7px 0 0;
  font-family: var(--mnc-serif);
  font-size: 0.92rem;
  line-height: 1.62;
  color: var(--mnc-ink-soft);
}

.doc-arrow {
  position: absolute;
  top: 29px;
  right: 6px;
  font-family: var(--mnc-serif);
  font-size: 20px;
  color: var(--mnc-vermilion);
  transition: transform 0.18s ease;
}

.doc-link:hover h3 {
  color: var(--mnc-vermilion);
}

.doc-link:hover .doc-arrow {
  transform: translateX(4px);
}

.notice {
  max-width: 1160px;
  margin: 64px auto 0;
  padding: 0 32px;
}

.notice-inner {
  display: flex;
  gap: 15px;
  padding: 19px 22px;
  border: 1px solid var(--mnc-line);
  border-left: 3px solid var(--mnc-vermilion);
  border-radius: 0 3px 3px 0;
  background: rgba(255, 253, 247, 0.55);
}

.notice-mark {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 23px;
  height: 23px;
  margin-top: 2px;
  border: 1px solid var(--mnc-vermilion);
  border-radius: 50%;
  font-family: Georgia, serif;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  color: var(--mnc-vermilion);
}

.notice p {
  margin: 0;
  font-family: var(--mnc-serif);
  font-size: 0.94rem;
  line-height: 1.66;
  color: var(--mnc-ink-soft);
}

.notice strong {
  font-weight: 600;
  color: var(--mnc-ink);
}

.home-footer {
  margin-top: 60px;
  border-top: 1px solid var(--mnc-line);
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 28px;
  max-width: 1160px;
  margin: 0 auto;
  padding: 24px 32px 40px;
  font-family: var(--vp-font-family-base);
  font-size: 12.5px;
  color: var(--mnc-ink-soft);
}

.footer-note {
  margin: 0;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
}

.footer-links a {
  padding-bottom: 2px;
  border-bottom: 1px solid transparent;
  color: var(--mnc-ink-soft);
  text-decoration: none;
}

.footer-links a:hover {
  border-color: var(--mnc-vermilion);
  color: var(--mnc-vermilion);
}

@media (max-width: 960px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 38px;
    padding: 56px 24px 56px;
  }

  .verdict {
    max-width: 620px;
  }

  .cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .doc-grid {
    grid-template-columns: 1fr;
  }

  .scope,
  .reading {
    padding: 56px 24px 0;
  }

  .notice {
    margin-top: 48px;
    padding: 0 24px;
  }

  .footer-inner {
    padding: 22px 24px 36px;
  }
}

@media (max-width: 620px) {
  .cards {
    grid-template-columns: 1fr;
  }

  .verdict-item {
    grid-template-columns: 1fr;
  }

  .chip {
    justify-self: start;
  }

  .hero {
    padding: 44px 24px 48px;
  }
}
</style>
