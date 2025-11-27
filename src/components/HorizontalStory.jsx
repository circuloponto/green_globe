import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { TextReveal } from './TextReveal'
import styles from './HorizontalStory.module.css'

const storyPanels = [
  {
    id: 1,
    year: '1970',
    title: 'The Awakening',
    description:
      'The first Earth Day marked the beginning of the modern environmental movement. 20 million Americans took to the streets, demanding change.',
    image:
      'https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    stat: '20M',
    statLabel: 'Participants',
  },
  {
    id: 2,
    year: '1992',
    title: 'Global Unity',
    description:
      'The Rio Earth Summit brought together 172 nations to address environmental challenges. The concept of sustainable development was born.',
    image:
      'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    stat: '172',
    statLabel: 'Nations United',
  },
  {
    id: 3,
    year: '2015',
    title: 'Paris Agreement',
    description:
      'A landmark international accord to combat climate change. 196 countries committed to limiting global warming to 1.5°C above pre-industrial levels.',
    image:
      'https://images.pexels.com/photos/1423600/pexels-photo-1423600.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    stat: '1.5°C',
    statLabel: 'Target Limit',
  },
  {
    id: 4,
    year: '2024',
    title: 'The Green Revolution',
    description:
      'Renewable energy now powers 30% of global electricity. Electric vehicles outsell combustion engines in major markets. The tide is turning.',
    image:
      'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    stat: '30%',
    statLabel: 'Renewable Energy',
  },
  {
    id: 5,
    year: 'Future',
    title: 'Our Tomorrow',
    description:
      'The choices we make today will define the world of tomorrow. Every action counts. Every voice matters. The future is in our hands.',
    image:
      'https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    stat: '∞',
    statLabel: 'Possibilities',
  },
]

export function HorizontalStory() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const x = useTransform(scrollYProgress, [0, 1], ['0%', `-${(storyPanels.length - 1) * 100}%`])

  return (
    <section id="story" ref={containerRef} className={styles.container}>
      <div className={styles.sticky}>
        <motion.div className={styles.horizontalWrapper} style={{ x }}>
          {storyPanels.map((panel, index) => (
            <StoryPanel key={panel.id} panel={panel} index={index} progress={scrollYProgress} />
          ))}
        </motion.div>

        <div className={styles.progressBar}>
          <motion.div
            className={styles.progressFill}
            style={{ scaleX: scrollYProgress }}
          />
        </div>

        <div className={styles.timelineNav}>
          {storyPanels.map((panel, index) => (
            <motion.button
              key={panel.id}
              className={styles.timelineItem}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className={styles.timelineYear}>{panel.year}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}

function StoryPanel({ panel, index, progress }) {
  const panelProgress = useTransform(
    progress,
    [index / storyPanels.length, (index + 1) / storyPanels.length],
    [0, 1]
  )

  const imageScale = useTransform(panelProgress, [0, 0.5, 1], [1.2, 1, 1.1])
  const contentOpacity = useTransform(panelProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const contentY = useTransform(panelProgress, [0, 0.2, 0.8, 1], [50, 0, 0, -50])

  return (
    <div className={styles.panel}>
      <motion.div className={styles.imageWrapper}>
        <motion.img
          src={panel.image}
          alt={panel.title}
          className={styles.image}
          style={{ scale: imageScale }}
        />
        <div className={styles.imageOverlay} />
      </motion.div>

      <motion.div
        className={styles.content}
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <div className={styles.yearBadge}>
          <span className={styles.yearText}>{panel.year}</span>
        </div>

        <h2 className={styles.title}>{panel.title}</h2>

        <p className={styles.description}>{panel.description}</p>

        <div className={styles.stat}>
          <span className={styles.statValue}>{panel.stat}</span>
          <span className={styles.statLabel}>{panel.statLabel}</span>
        </div>
      </motion.div>

      <div className={styles.panelNumber}>
        <span>{String(index + 1).padStart(2, '0')}</span>
        <span className={styles.panelDivider}>/</span>
        <span>{String(storyPanels.length).padStart(2, '0')}</span>
      </div>
    </div>
  )
}
