import type * as Preset from '@docusaurus/preset-classic'
import type { Config } from '@docusaurus/types'
import { themes as prismThemes } from 'prism-react-renderer'

const repo = 'https://github.com/nhonn/nitro-placeholder'
const url = 'https://nitro-placeholder.otterspark.xyz'
const npm = 'https://www.npmjs.com/package/nitro-placeholder'

const config: Config = {
  title: 'nitro-placeholder',
  tagline: 'Nitro module for NitroUI apps, built with Nitro 1.0 in Swift and Kotlin.',
  favicon: 'img/logo.svg',

  url,
  baseUrl: '/',
  organizationName: 'nhonn',
  projectName: 'nitro-placeholder',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },

  future: {
    v4: true,
    // Everything `faster: true` enables, minus swcHtmlMinimizer: @swc/html's
    // native binding fails to load in Cloudflare Pages builds.
    faster: {
      swcJsLoader: true,
      swcJsMinimizer: true,
      swcHtmlMinimizer: false,
      lightningCssMinimizer: true,
      mdxCrossCompilerCache: true,
      rspackBundler: true,
      rspackPersistentCache: true,
      ssgWorkerThreads: true,
      gitEagerVcs: true,
    },
  },

  headTags: [
    {
      tagName: 'link',
      attributes: { rel: 'alternate', type: 'text/plain', href: '/llms.txt', title: 'llms.txt' },
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        name: 'nitro-placeholder',
        description:
          'Nitro module for NitroUI apps on iOS and Android, built with Nitro 1.0 in Swift and Kotlin.',
        url,
        codeRepository: repo,
        programmingLanguage: ['TypeScript', 'Swift', 'Kotlin'],
        runtimePlatform: ['iOS', 'Android', 'NitroUI'],
        license: 'https://opensource.org/licenses/MIT',
        author: { '@type': 'Person', name: 'Noah Nguyen' },
      }),
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: `${repo}/tree/main/website/`,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    metadata: [
      {
        name: 'keywords',
        content:
          'nitro-placeholder, NitroUI, Nitro modules, Nitro 1.0, Swift, Kotlin, iOS, Android',
      },
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'nitro-placeholder',
      logo: {
        alt: 'nitro-placeholder',
        src: 'img/logo.svg',
      },
      items: [
        { type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs' },
        { to: '/docs/api/nitro-placeholder', position: 'left', label: 'API' },
        { to: '/docs/resources/changelog', position: 'left', label: 'Changelog' },
        { href: npm, position: 'right', label: 'npm' },
        { href: repo, position: 'right', label: 'GitHub', className: 'navbar-cta' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get started',
          items: [
            { label: 'Overview', to: '/docs' },
            { label: 'Installation', to: '/docs/getting-started/installation' },
            { label: 'Quick start', to: '/docs/getting-started/quick-start' },
          ],
        },
        {
          title: 'Reference',
          items: [
            { label: 'Placeholder', to: '/docs/api/nitro-placeholder' },
            { label: 'Example app', to: '/docs/resources/example-app' },
            { label: 'Changelog', to: '/docs/resources/changelog' },
          ],
        },
        {
          title: 'Project',
          items: [
            { label: 'GitHub', href: repo },
            { label: 'npm', href: npm },
            { label: 'NitroUI', href: 'https://nitro-ui.com' },
            { label: 'Report an issue', href: `${repo}/issues/new/choose` },
          ],
        },
      ],
      copyright: `MIT License · Copyright © ${new Date().getFullYear()} Noah Nguyen`,
    },
    prism: {
      theme: prismThemes.github,
      additionalLanguages: ['bash', 'diff'],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  } satisfies Preset.ThemeConfig,
}

export default config
