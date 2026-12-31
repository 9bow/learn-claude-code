import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://9bow.github.io',
  base: '/learn-claude-code',
  integrations: [
    starlight({
      head: [
        {
          tag: 'script',
          attrs: { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-69XQE497LM' },
        },
        {
          tag: 'script',
          content: `window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\ngtag('config', 'G-69XQE497LM');`,
        },
      ],
      title: 'Claude Code 공개 기능 Deep Dive',
      defaultLocale: 'root',
      locales: {
        root: { label: '한국어', lang: 'ko' },
      },
      sidebar: [
        { label: '01. 핵심 아키텍처', items: [{ autogenerate: { directory: '01-core-architecture' } }] },
        { label: '02. 도구 시스템', items: [{ autogenerate: { directory: '02-tool-system' } }] },
        { label: '03. 에이전트 지능', items: [{ autogenerate: { directory: '03-agent-intelligence' } }] },
        { label: '04. 권한과 보안', items: [{ autogenerate: { directory: '04-permissions-security' } }] },
        { label: '05. 메모리와 컨텍스트', items: [{ autogenerate: { directory: '05-memory-context' } }] },
        { label: '06. 인터페이스와 UI', items: [{ autogenerate: { directory: '06-interface-ui' } }] },
        { label: '07. 인프라스트럭처', items: [{ autogenerate: { directory: '07-infrastructure' } }] },
        { label: '08. 연결성과 확장', items: [{ autogenerate: { directory: '08-connectivity' } }] },
        { label: '09. SDK와 프로그래매틱 사용', items: [{ autogenerate: { directory: '09-sdk-programmatic' } }] },
        { label: '10. 공개 기능과 전체 조망', items: [{ autogenerate: { directory: '10-unreleased-bigpicture' } }] },
      ],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/9bow/learn-claude-code' },
      ],
      components: { MarkdownContent: './src/components/MarkdownContent.astro' },
      customCss: ['./src/styles/global.css', './src/styles/custom.css'],
    }),
    react(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
