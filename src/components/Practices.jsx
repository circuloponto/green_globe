import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import styles from './Practices.module.css'

const practices = [
  {
    id: 1,
    number: '01',
    title: 'Renewable Energy',
    subtitle: 'Powering Tomorrow',
    description:
      'Solar, wind, and hydroelectric power are revolutionizing how we generate electricity. By 2030, renewables could provide 65% of global electricity.',
    image:
      'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    facts: ['Solar costs dropped 89% since 2010', 'Wind power is now cheapest in 2/3 of world'],
  },
  {
    id: 2,
    number: '02',
    title: 'Circular Economy',
    subtitle: 'Waste to Resource',
    description:
      'Moving beyond the take-make-dispose model. Products are designed for longevity, reuse, and recycling, keeping materials in circulation.',
    image:
      'https://images.pexels.com/photos/802221/pexels-photo-802221.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    facts: ['Could reduce emissions by 39%', 'Creates 700,000 new jobs by 2030'],
  },
  {
    id: 3,
    number: '03',
    title: 'Regenerative Agriculture',
    subtitle: 'Healing the Soil',
    description:
      'Farming practices that restore soil health, increase biodiversity, and sequester carbon. Working with nature, not against it.',
    image:
      'https://images.pexels.com/photos/1084540/pexels-photo-1084540.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    facts: ['Can sequester 1 ton CO2/acre/year', 'Increases crop yields by 20%'],
  },
  {
    id: 4,
    number: '04',
    title: 'Ocean Conservation',
    subtitle: 'Protecting Blue Carbon',
    description:
      'Marine ecosystems store 50x more carbon than forests. Protecting oceans is crucial for climate stability and biodiversity.',
    image:
      'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    facts: ['Oceans absorb 30% of CO2 emissions', 'Marine protected areas up 300% since 2000'],
  },
  {
    id: 5,
    number: '05',
    title: 'Urban Rewilding',
    subtitle: 'Cities as Ecosystems',
    description:
      'Transforming urban spaces into thriving habitats. Green roofs, urban forests, and wildlife corridors are reshaping our cities.',
    image:
      'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    facts: ['Green roofs reduce temps by 5°C', 'Urban trees save $500M/year in energy'],
  },
]

export function Practices() {
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  return (
    <section id="practices" ref={containerRef} className={styles.practices}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.label}>State of the Art</span>
          <h2 className={styles.title}>
            Ecological
            <br />
            <span className={styles.titleAccent}>Practices</span>
          </h2>
        </motion.div>

        <div className={styles.content}>
          <div className={styles.list}>
            {practices.map((practice, index) => (
              <PracticeItem
                key={practice.id}
                practice={practice}
                isActive={index === activeIndex}
                onClick={() => setActiveIndex(index)}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>

          <div className={styles.preview}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                className={styles.previewContent}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className={styles.imageWrapper}>
                  <motion.img
                    src={practices[activeIndex].image}
                    alt={practices[activeIndex].title}
                    className={styles.image}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8 }}
                  />
                  <div className={styles.imageOverlay} />
                </div>

                <div className={styles.previewInfo}>
                  <h3 className={styles.previewTitle}>
                    {practices[activeIndex].subtitle}
                  </h3>
                  <p className={styles.previewDescription}>
                    {practices[activeIndex].description}
                  </p>
                  <ul className={styles.facts}>
                    {practices[activeIndex].facts.map((fact, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + i * 0.1 }}
                      >
                        <span className={styles.factIcon}>→</span>
                        {fact}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

function PracticeItem({ practice, isActive, onClick, index, isInView }) {
  return (
    <motion.div
      className={`${styles.item} ${isActive ? styles.active : ''}`}
      onClick={onClick}
      initial={{ opacity: 0, x: -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ x: 10 }}
      data-cursor-hover
    >
      <span className={styles.number}>{practice.number}</span>
      <div className={styles.itemContent}>
        <h3 className={styles.itemTitle}>{practice.title}</h3>
        <motion.div
          className={styles.itemLine}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isActive ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />
      </div>
      <motion.span
        className={styles.arrow}
        animate={{ x: isActive ? 5 : 0, opacity: isActive ? 1 : 0.3 }}
      >
        →
      </motion.span>
    </motion.div>
  )
}
