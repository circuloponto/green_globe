import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { TextReveal } from './TextReveal'
import styles from './CallToAction.module.css'

export function CallToAction() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360])

  return (
    <section id="action" ref={containerRef} className={styles.cta}>
      <div className={styles.background}>
        <motion.div className={styles.circle} style={{ y, rotate }}>
          <svg viewBox="0 0 200 200" className={styles.circleSvg}>
            <defs>
              <path
                id="circlePath"
                d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
              />
            </defs>
            <text>
              <textPath href="#circlePath" className={styles.circleText}>
                ACT NOW • SAVE THE PLANET • ACT NOW • SAVE THE PLANET •
              </textPath>
            </text>
          </svg>
        </motion.div>
      </div>

      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.label}>Join the Movement</span>

          <h2 className={styles.title}>
            <TextReveal>The time for action is now</TextReveal>
          </h2>

          <p className={styles.description}>
            Every choice matters. Every voice counts. Together, we can create a
            sustainable future for generations to come.
          </p>

          <div className={styles.actions}>
            <motion.a
              href="#"
              className={styles.primaryButton}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className={styles.buttonText}>Get Involved</span>
              <span className={styles.buttonIcon}>→</span>
            </motion.a>

            <motion.a
              href="#"
              className={styles.secondaryButton}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className={styles.buttonText}>Learn More</span>
            </motion.a>
          </div>
        </motion.div>

        <div className={styles.marquee}>
          <motion.div
            className={styles.marqueeTrack}
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {[...Array(2)].map((_, i) => (
              <div key={i} className={styles.marqueeContent}>
                <span>Reduce</span>
                <span className={styles.marqueeIcon}>🌱</span>
                <span>Reuse</span>
                <span className={styles.marqueeIcon}>♻️</span>
                <span>Recycle</span>
                <span className={styles.marqueeIcon}>🌍</span>
                <span>Restore</span>
                <span className={styles.marqueeIcon}>🌿</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
