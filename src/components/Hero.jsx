import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { TextReveal, LineReveal } from './TextReveal'
import styles from './Hero.module.css'

export function Hero() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 300])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2])

  return (
    <section ref={containerRef} className={styles.hero}>
      <motion.div className={styles.backgroundWrapper} style={{ scale }}>
        <div className={styles.backgroundOverlay} />
        <video
          className={styles.backgroundVideo}
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.pexels.com/photos/957024/forest-trees-perspective-bright-957024.jpeg?auto=compress&cs=tinysrgb&w=1920"
        >
          <source
            src="https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4"
            type="video/mp4"
          />
        </video>
      </motion.div>

      <motion.div className={styles.content} style={{ y, opacity }}>
        <motion.div
          className={styles.tagline}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span className={styles.taglineYear}>2024</span>
          <span className={styles.taglineDivider} />
          <span className={styles.taglineText}>State of the Art Ecology</span>
        </motion.div>

        <h1 className={styles.title}>
          <LineReveal delay={0.2}>The Future</LineReveal>
          <br />
          <LineReveal delay={0.4}>
            <span className={styles.titleAccent}>is</span> Green
          </LineReveal>
        </h1>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <TextReveal delay={0.8}>
            Exploring sustainable practices and ecological innovations that are reshaping our world
          </TextReveal>
        </motion.p>

        <motion.div
          className={styles.scrollIndicator}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <span className={styles.scrollText}>Scroll to explore</span>
          <motion.div
            className={styles.scrollLine}
            animate={{ scaleY: [0, 1, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      </motion.div>

      <div className={styles.decorativeElements}>
        <motion.div
          className={styles.floatingLeaf}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          🍃
        </motion.div>
        <motion.div
          className={`${styles.floatingLeaf} ${styles.leaf2}`}
          animate={{
            y: [0, 15, 0],
            rotate: [0, -15, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        >
          🌿
        </motion.div>
      </div>
    </section>
  )
}
