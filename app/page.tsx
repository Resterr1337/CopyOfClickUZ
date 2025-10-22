import Card from '@/components/Card'
import Image from 'next/image'
import styles from '@/styles/Home.module.css'

export default function Home() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.center}>
          <Image
            src="/next.svg"
            alt="Next.js Logo"
            width={180}
            height={37}
            priority
          />
        </div>
        <h1 className={styles.title}>Welcome to Next.js with TypeScript</h1>
        <p className={styles.description}>
          Get started by editing <code className={styles.code}>app/page.tsx</code>
        </p>
      </section>

      <section className={styles.grid}>
        <a
          href="https://nextjs.org/docs"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Docs <span>-&gt;</span>
          </h2>
          <p>Find in-depth information about Next.js features and API.</p>
        </a>

        <a
          href="https://nextjs.org/learn"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Learn <span>-&gt;</span>
          </h2>
          <p>Learn about Next.js in an interactive course with quizzes!</p>
        </a>

        <a
          href="https://nextjs.org/docs/app"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            App Router <span>-&gt;</span>
          </h2>
          <p>Explore the new Next.js 13+ App Router with React Server Components.</p>
        </a>

        <a
          href="https://vercel.com/templates/next.js"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Templates <span>-&gt;</span>
          </h2>
          <p>Discover and deploy boilerplate example Next.js projects.</p>
        </a>
      </section>

      <section className={styles.featureCards}>
        <Card title="TypeScript-first">
          Benefit from static typing, IntelliSense, and safer refactors with TypeScript enabled out of the box.
        </Card>
        <Card title="App Router Ready">
          Leverage the App Router with layouts, server components, and streaming responses for modern UX.
        </Card>
        <Card title="Modular Styling">
          Use CSS Modules for scoped component styling, keeping styles maintainable and easy to reason about.
        </Card>
      </section>
    </div>
  )
}
