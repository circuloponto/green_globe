import { useRef } from 'react'
import { motion, useInView, useSpring, useTransform } from 'framer-motion'
import styles from './Stats.module.css'

const stats = [
  {
    value: 8.1,
    suffix: 'M',
    label: 'Species on Earth',
    description: 'Estimated number of species, with 86% yet to be discovered',
  },
  {
    value: 30,
    suffix: '%',
    label: 'Forest Coverage',
    description: 'Of Earth\'s land surface is covered by forests',
  },
  {
    value: 71,
    suffix: '%',
    label: 'Ocean Coverage',
    description: 'Of Earth\'s surface is covered by oceans',
  },
  {
    value: 1,
    suffix: 'M+',
    label: 'Species at Risk',
    description: 'Species threatened with extinction',
  },
]

export function Stats() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  return (
    <section ref={containerRef} className={styles.stats}>
      <div className={styles.background}>
        <motion.div
          className={styles.gradientOrb}
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.label}>By the Numbers</span>
          <h2 className={styles.title}>
            Understanding Our
            <br />
            <span className={styles.titleAccent}>Planet</span>
          </h2>
        </motion.div>

        <div className={styles.grid}>
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              stat={stat}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function StatCard({ stat, index, isInView }) {
  const count = useSpring(0, { duration: 2000, bounce: 0 })

  if (isInView) {
    count.set(stat.value)
  }

  const rounded = useTransform(count, (latest) => {
    if (stat.value < 10) {
      return latest.toFixed(1)
    }
    return Math.round(latest)
  })

  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      whileHover={{ y: -10 }}
    >
      <div className={styles.cardInner}>
        <div className={styles.valueWrapper}>
          <motion.span className={styles.value}>{rounded}</motion.span>
          <span className={styles.suffix}>{stat.suffix}</span>
        </div>
        <h3 className={styles.cardLabel}>{stat.label}</h3>
        <p className={styles.cardDescription}>{stat.description}</p>
      </div>
      <div className={styles.cardGlow} />
    </motion.div>
  )
}
