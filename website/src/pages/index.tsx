import { useState, type ReactNode } from 'react'
import { clsx } from 'clsx'
import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import CodeBlock from '@theme/CodeBlock'
import Layout from '@theme/Layout'

import styles from './index.module.css'

const installCommand = 'bun add nitro-placeholder'

function CopyIcon({ copied }: { copied: boolean }) {
  return copied ? (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <rect
        x="8"
        y="8"
        width="12"
        height="12"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  )
}

function InstallPill() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(installCommand)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <div className={styles.install}>
      <span className={styles.installPrompt}>$</span>
      <code>{installCommand}</code>
      <button
        type="button"
        className={styles.iconButton}
        onClick={copy}
        aria-label="Copy install command"
      >
        <CopyIcon copied={copied} />
      </button>
    </div>
  )
}

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroMeta}>
        <span className={styles.badgeNew}>v0.0.0</span>
        <span>Nitro 1.0 · Swift · Kotlin</span>
      </div>
      <h1 className={styles.heroTitle}>
        Placeholder
        <br />
        for NitroUI.
      </h1>
      <p className={styles.heroSubtitle}>
        A Nitro 1.0 module with Swift and Kotlin implementations behind one typed TypeScript API.
      </p>
      <div className={styles.heroActions}>
        <Link className={styles.buttonPrimary} to="/docs/getting-started/quick-start">
          Get started
        </Link>
        <Link className={styles.buttonSecondary} to="/docs/api/nitro-placeholder">
          API reference
        </Link>
      </div>
      <InstallPill />
    </header>
  )
}

interface ProductCard {
  tone: 'coral' | 'blue' | 'magenta' | 'dark'
  eyebrow: string
  title: string
  tagline: string
  to: string
  mark: ReactNode
}

const products: ProductCard[] = [
  {
    tone: 'coral',
    eyebrow: 'Android',
    title: 'Kotlin',
    tagline: 'A HybridObject implementation linked into the NitroUI Android runtime.',
    to: '/docs/getting-started/installation',
    mark: <span className={styles.cardMarkText}>Kotlin</span>,
  },
  {
    tone: 'blue',
    eyebrow: 'iOS',
    title: 'Swift',
    tagline: 'A Swift package the NitroUI CLI links into the iOS build.',
    to: '/docs/getting-started/installation',
    mark: <span className={styles.cardMarkText}>Swift</span>,
  },
  {
    tone: 'magenta',
    eyebrow: 'Placeholder',
    title: 'One API',
    tagline: 'The same typed TypeScript calls on both platforms.',
    to: '/docs/api/nitro-placeholder',
    mark: <span className={styles.cardMarkText}>{'{ }'}</span>,
  },
  {
    tone: 'dark',
    eyebrow: 'Nitro 1.0',
    title: 'Nitrogen',
    tagline: 'Bindings generated from one HybridObject spec, never edited by hand.',
    to: '/docs/resources/contributing',
    mark: <span className={styles.cardMarkText}>Native</span>,
  },
]

function ProductMatrix() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Two platforms. One API.</h2>
        <p className={styles.sectionSubtitle}>
          Native code on each platform, one spec in TypeScript.
        </p>
      </div>
      <div className={styles.productMatrix}>
        {products.map((product) => (
          <Link
            key={product.title}
            to={product.to}
            className={clsx(styles.productCard, styles[product.tone])}
          >
            <span className={styles.cardEyebrow}>{product.eyebrow}</span>
            <h3 className={styles.cardTitle}>{product.title}</h3>
            <p className={styles.cardTagline}>{product.tagline}</p>
            <div className={styles.cardMark}>{product.mark}</div>
          </Link>
        ))}
      </div>
    </section>
  )
}

interface Feature {
  title: string
  description: string
  to: string
  icon: ReactNode
}

const iconProps = {
  viewBox: '0 0 24 24',
  width: 28,
  height: 28,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

const features: Feature[] = [
  {
    title: 'Synchronous calls',
    description: 'add() returns on the JavaScript thread, with no bridge round trip.',
    to: '/docs/api/nitro-placeholder#add',
    icon: (
      <svg {...iconProps}>
        <path d="M13 3L5 14h6l-1 7 8-11h-6z" />
      </svg>
    ),
  },
  {
    title: 'Async calls',
    description: 'greet() resolves a Promise computed off the JavaScript thread.',
    to: '/docs/api/nitro-placeholder#greet',
    icon: (
      <svg {...iconProps}>
        <path d="M20 12a8 8 0 1 1-2.3-5.6" />
        <path d="M20 4v4h-4" />
      </svg>
    ),
  },
  {
    title: 'Zero linking',
    description: 'bun run nitro-ui prepare finds the module and links it on both platforms.',
    to: '/docs/getting-started/installation',
    icon: (
      <svg {...iconProps}>
        <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
        <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
      </svg>
    ),
  },
  {
    title: 'Native tests',
    description: 'Harness tests run inside the example app on a simulator and an emulator.',
    to: '/docs/resources/example-app',
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
]

function FeatureMatrix() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Built on Nitro</h2>
        <p className={styles.sectionSubtitle}>
          Direct JSI calls into Swift and Kotlin, with types checked end to end.
        </p>
      </div>
      <div className={styles.featureGrid}>
        {features.map((feature) => (
          <Link key={feature.title} to={feature.to} className={styles.featureTile}>
            <div className={styles.featureIcon}>{feature.icon}</div>
            <h3 className={styles.featureTitle}>{feature.title}</h3>
            <p className={styles.featureDescription}>{feature.description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

const samples = [
  {
    id: 'sync',
    label: 'Sync',
    code: `import { Placeholder } from 'nitro-placeholder'

Placeholder.add(2, 3) // 5`,
  },
  {
    id: 'async',
    label: 'Async',
    code: `import { Placeholder } from 'nitro-placeholder'

const greeting = await Placeholder.greet('Ada') // 'Hi, Ada!'`,
  },
]

function CodeShowcase() {
  const [active, setActive] = useState(samples[0].id)
  const sample = samples.find((s) => s.id === active) ?? samples[0]
  return (
    <section className={styles.section}>
      <div className={styles.showcase}>
        <div className={styles.showcaseText}>
          <h2 className={styles.sectionTitle}>Call native code from TypeScript</h2>
          <p className={styles.sectionSubtitle}>
            Import the HybridObject and call it. Nitrogen generates the bindings.
          </p>
          <Link className={styles.buttonSecondary} to="/docs/api/nitro-placeholder">
            Read the API
          </Link>
        </div>
        <div className={styles.showcaseCode}>
          <div className={styles.tabs} role="tablist">
            {samples.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={s.id === active}
                className={clsx(styles.tab, s.id === active && styles.tabActive)}
                onClick={() => setActive(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <CodeBlock language="ts">{sample.code}</CodeBlock>
        </div>
      </div>
    </section>
  )
}

const stats = [
  { value: 'Nitro 1.0', label: 'nitro-core nightly 137' },
  { value: '0.6.1+', label: 'nitro-ui-renderer' },
  { value: 'Swift', label: 'iOS implementation' },
  { value: 'Kotlin', label: 'Android implementation' },
]

function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <div className={styles.statValue}>{stat.value}</div>
            <div className={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Promo() {
  return (
    <section className={styles.section}>
      <div className={styles.promo}>
        <div>
          <h2 className={styles.promoTitle}>Add it to your app.</h2>
          <p className={styles.promoText}>
            Install the package, run nitro-ui prepare, and call it.
          </p>
        </div>
        <Link className={styles.buttonTertiary} to="/docs/getting-started/installation">
          Install
        </Link>
      </div>
    </section>
  )
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext()
  return (
    <Layout title="Placeholder for NitroUI" description={siteConfig.tagline}>
      <main className={styles.main}>
        <Hero />
        <ProductMatrix />
        <FeatureMatrix />
        <CodeShowcase />
        <Stats />
        <Promo />
      </main>
    </Layout>
  )
}
