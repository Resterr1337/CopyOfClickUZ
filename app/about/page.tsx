import styles from '@/styles/About.module.css'

export default function AboutPage() {
  return (
    <section className={styles.container}>
      <h1>About This Starter</h1>
      <p>
        This project provides a modern Next.js and TypeScript setup including a global
        layout, example pages, and pre-configured linting. Use it as a starting point
        for new applications or prototypes.
      </p>
      <ul>
        <li>✅ TypeScript enabled by default</li>
        <li>✅ App Router layout with shared header and footer</li>
        <li>✅ Scoped CSS modules for component styling</li>
        <li>✅ Ready-to-use development scripts</li>
      </ul>
    </section>
  )
}
