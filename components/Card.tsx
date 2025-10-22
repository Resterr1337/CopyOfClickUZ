import type { ReactNode } from 'react'
import styles from '@/styles/Card.module.css'

interface CardProps {
  title: string
  children: ReactNode
  href?: string
}

export default function Card({ title, children, href }: CardProps) {
  const content = (
    <>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.content}>{children}</div>
    </>
  )

  if (href) {
    return (
      <a href={href} className={styles.card} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    )
  }

  return <div className={styles.card}>{content}</div>
}
