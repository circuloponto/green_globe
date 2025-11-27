import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { TextReveal, LineReveal } from './TextReveal'
import { MagneticButton } from './MagneticButton'
import { usePexels } from '../hooks/usePexels'
import styles from './HorizontalScroll.module.css'

const sections = [
  {
    id: 'intro',
    type: 'hero',
    year: '2024',
    title: 'The Future',
    titleAccent: 'is Green',
    subtitle: 'Exploring sustainable practices and ecological innovations that are reshaping our world',
    image: 'https://images.pexels.com/photos/957024/forest-trees-perspective-bright-957024.jpeg?auto=compress&cs=tinysrgb&w=1920',
    video: 'https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4',
  },
  {
    id: 'awakening',
    type: 'story',
    year: '1970',
    number: '01',
    title: 'The Awakening',
    description: 'The first Earth Day marked the beginning of the modern environmental movement. 20 million Americans took to the streets, demanding change.',
    stat: '20M',
    statLabel: 'Participants',
    image: 'https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?auto=compress&cs=tinysrgb&w=1920',
  },
  {
    id: 'unity',
    type: 'story',
    year: '1992',
    number: '02',
    title: 'Global Unity',
    description: 'The Rio Earth Summit brought together 172 nations to address environmental challenges. The concept of sustainable development was born.',
    stat: '172',
    statLabel: 'Nations United',
    image: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=1920',
  },
  {
    id: 'paris',
    type: 'story',
    year: '2015',
    number: '03',
    title: 'Paris Agreement',
    description: 'A landmark international accord to combat climate change. 196 countries committed to limiting global warming to 1.5°C above pre-industrial levels.',
    stat: '1.5°C',
    statLabel: 'Target Limit',
    image: 'https://images.pexels.com/photos/1423600/pexels-photo-1423600.jpeg?auto=compress&cs=tinysrgb&w=1920',
  },
  {
    id: 'revolution',
    type: 'story',
    year: '2024',
    number: '04',
    title: 'The Green Revolution',
    description: 'Renewable energy now powers 30% of global electricity. Electric vehicles outsell combustion engines in major markets. The tide is turning.',
    stat: '30%',
    statLabel: 'Renewable Energy',
    image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=1920',
  },
  {
    id: 'gallery',
    type: 'gallery',
    title: 'Nature\'s',
    titleAccent: 'Masterpieces',
  },
  {
    id: 'practices',
    type: 'practices',
    title: 'Ecological',
    titleAccent: 'Practices',
    practices: [
      { name: 'Renewable Energy', desc: 'Solar, wind, and hydroelectric power revolutionizing electricity generation', url: 'https://www.irena.org/Energy-Transition/Technology' },
      { name: 'Circular Economy', desc: 'Products designed for longevity, reuse, and recycling', url: 'https://ellenmacarthurfoundation.org/topics/circular-economy-introduction/overview' },
      { name: 'Regenerative Agriculture', desc: 'Farming that restores soil health and sequesters carbon', url: 'https://regenerationinternational.org/why-regenerative-agriculture/' },
      { name: 'Ocean Conservation', desc: 'Protecting marine ecosystems that store 50x more carbon than forests', url: 'https://oceanconservancy.org/' },
      { name: 'Urban Rewilding', desc: 'Transforming cities into thriving habitats', url: 'https://www.rewildingeurope.com/what-is-rewilding/' },
    ],
  },
  {
    id: 'action',
    type: 'cta',
    title: 'The time for',
    titleAccent: 'action is now',
    description: 'Every choice matters. Every voice counts. Together, we can create a sustainable future for generations to come.',
    image: 'https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=1920',
  },
]

export function HorizontalScroll({ scrollYProgress }) {
  const containerRef = useRef(null)
  const { images } = usePexels('nature forest ecology', 6)
  const totalSections = sections.length
  const gap = 60 // px gap between sections

  // Calculate total scroll distance including gaps
  // Each section is 100vw - nav-width, plus gaps between sections
  const x = useTransform(scrollYProgress, (value) => {
    const navWidth = 80 // matches --nav-width
    const sectionWidth = window.innerWidth - navWidth
    const totalWidth = (sectionWidth * totalSections) + (gap * (totalSections - 1))
    const viewportWidth = sectionWidth
    const maxScroll = totalWidth - viewportWidth
    return -value * maxScroll
  })

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.sticky}>
        <motion.div className={styles.track} style={{ x }}>
          {sections.map((section, index) => (
            <Section
              key={section.id}
              section={section}
              index={index}
              total={totalSections}
              progress={scrollYProgress}
              galleryImages={images}
            />
          ))}
        </motion.div>
      </div>
    </div>
  )
}

function Section({ section, index, total, progress, galleryImages }) {
  // Calculate per-section parallax - each section has its own range
  const sectionStart = index / total
  const sectionEnd = (index + 1) / total
  const sectionMid = (sectionStart + sectionEnd) / 2
  
  // Image moves within its own section only
  const imageParallax = useTransform(
    progress,
    [sectionStart, sectionEnd],
    ['-15%', '15%']
  )

  // Zoom effect - starts zoomed in, zooms out to normal at center, zooms back in
  const imageScale = useTransform(
    progress,
    [sectionStart, sectionMid, sectionEnd],
    [1.15, 1, 1.15]
  )

  switch (section.type) {
    case 'hero':
      return <HeroSection section={section} imageParallax={imageParallax} imageScale={imageScale} />
    case 'story':
      return <StorySection section={section} index={index} total={total} imageParallax={imageParallax} imageScale={imageScale} />
    case 'gallery':
      return <GallerySection section={section} />
    case 'practices':
      return <PracticesSection section={section} progress={progress} sectionIndex={index} totalSections={total} />
    case 'cta':
      return <CTASection section={section} imageParallax={imageParallax} imageScale={imageScale} />
    default:
      return null
  }
}

function HeroSection({ section, imageParallax, imageScale }) {
  return (
    <div className={`${styles.section} ${styles.heroSection}`}>
      <motion.div className={styles.heroBackground} style={{ x: imageParallax, scale: imageScale }}>
        <video
          className={styles.heroVideo}
          autoPlay
          muted
          loop
          playsInline
          poster={section.image}
        >
          <source src={section.video} type="video/mp4" />
        </video>
      </motion.div>

      <div className={styles.heroContent}>
        <div className={styles.heroTagline}>
          <span className={styles.heroYear}>{section.year}</span>
          <span className={styles.heroDivider} />
          <span>State of the Art Ecology</span>
        </div>

        <h1 className={styles.heroTitle}>
          {section.title}
          <br />
          <span className={styles.heroTitleAccent}>{section.titleAccent}</span>
        </h1>

        <p className={styles.heroSubtitle}>{section.subtitle}</p>

        <div className={styles.scrollHint}>
          <span>Scroll to explore</span>
          <motion.div
            className={styles.scrollLine}
            animate={{ scaleX: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </div>
  )
}

function StorySection({ section, index, total, imageParallax, imageScale }) {
  return (
    <div className={`${styles.section} ${styles.storySection}`}>
      <motion.div className={styles.storyBackground} style={{ x: imageParallax, scale: imageScale }}>
        <img
          src={section.image}
          alt=""
          className={styles.storyImage}
        />
      </motion.div>

      <div className={styles.storyContent}>
        <div className={styles.storyMeta}>
          <span className={styles.storyNumber}>{section.number}</span>
          <span className={styles.storyYear}>{section.year}</span>
        </div>

        <h2 className={styles.storyTitle}>{section.title}</h2>
        <p className={styles.storyDescription}>{section.description}</p>

        <div className={styles.storyStat}>
          <span className={styles.storyStatValue}>{section.stat}</span>
          <span className={styles.storyStatLabel}>{section.statLabel}</span>
        </div>
      </div>

      <div className={styles.storyIndex}>
        <span>{String(index + 1).padStart(2, '0')}</span>
        <span className={styles.storyIndexDivider}>/</span>
        <span>{String(total).padStart(2, '0')}</span>
      </div>
    </div>
  )
}

// Premium curated gallery images
const galleryImages = [
  {
    id: 1,
    src: 'https://images.pexels.com/photos/3225517/pexels-photo-3225517.jpeg?auto=compress&cs=tinysrgb&w=1260',
    alt: 'Aerial view of winding river through forest',
    photographer: 'Tom Fisk',
    url: 'https://www.pexels.com/photo/aerial-view-of-river-between-green-leafed-trees-3225517/'
  },
  {
    id: 2,
    src: 'https://images.pexels.com/photos/2559941/pexels-photo-2559941.jpeg?auto=compress&cs=tinysrgb&w=1260',
    alt: 'Misty mountain peaks at sunrise',
    photographer: 'ผ Th',
    url: 'https://www.pexels.com/photo/green-mountains-under-white-sky-2559941/'
  },
  {
    id: 3,
    src: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=1260',
    alt: 'Northern lights over snowy landscape',
    photographer: 'Tobias Bjørkli',
    url: 'https://www.pexels.com/photo/northern-lights-2387873/'
  },
  {
    id: 4,
    src: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=1260',
    alt: 'Crystal clear lake reflecting mountains',
    photographer: 'Jaime Reimer',
    url: 'https://www.pexels.com/photo/body-of-water-near-mountains-2662116/'
  },
  {
    id: 5,
    src: 'https://images.pexels.com/photos/2835436/pexels-photo-2835436.jpeg?auto=compress&cs=tinysrgb&w=1260',
    alt: 'Lush green rainforest canopy',
    photographer: 'David Riaño Cortés',
    url: 'https://www.pexels.com/photo/green-leafed-trees-2835436/'
  },
  {
    id: 6,
    src: 'https://images.pexels.com/photos/2469122/pexels-photo-2469122.jpeg?auto=compress&cs=tinysrgb&w=1260',
    alt: 'Dramatic ocean waves at sunset',
    photographer: 'Emiliano Arano',
    url: 'https://www.pexels.com/photo/time-lapse-photography-of-ocean-waves-2469122/'
  }
]

function GallerySection({ section }) {
  return (
    <div className={`${styles.section} ${styles.gallerySection}`}>
      <div className={styles.galleryHeader}>
        <span className={styles.galleryLabel}>Gallery</span>
        <h2 className={styles.galleryTitle}>
          {section.title}
          <br />
          <span className={styles.galleryTitleAccent}>{section.titleAccent}</span>
        </h2>
      </div>

      <div className={styles.galleryGrid}>
        {galleryImages.map((image) => (
          <motion.a
            key={image.id}
            href={image.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.galleryItem}
            whileHover={{ scale: 1.02 }}
          >
            <img src={image.src} alt={image.alt} />
            <div className={styles.galleryItemOverlay}>
              <span className={styles.galleryItemTitle}>{image.alt}</span>
              <span className={styles.galleryItemPhotographer}>📷 {image.photographer}</span>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  )
}

function PracticeCard({ practice, index, progress, sectionStart, sectionEnd }) {
  // Calculate section center point
  const sectionMid = (sectionStart + sectionEnd) / 2
  
  // Each card has a staggered parallax effect
  const cardOffset = index * 0.015 // Stagger the timing
  
  // Cards slide in from right, reach position at center, then slide out left
  const x = useTransform(
    progress,
    [sectionStart + cardOffset, sectionMid, sectionEnd - cardOffset],
    [80 + (index * 20), 0, -40 - (index * 15)]
  )
  
  // Opacity: fade in before center, stay visible, fade slightly on exit
  const opacity = useTransform(
    progress,
    [sectionStart + cardOffset, sectionStart + cardOffset + 0.02, sectionEnd - 0.02, sectionEnd],
    [0, 1, 1, 0.8]
  )

  return (
    <motion.a
      href={practice.url}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.practiceItem}
      style={{ x, opacity }}
      whileHover={{ x: 10, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <span className={styles.practiceNumber}>{String(index + 1).padStart(2, '0')}</span>
      <div className={styles.practiceContent}>
        <h3 className={styles.practiceName}>{practice.name}</h3>
        <p className={styles.practiceDesc}>{practice.desc}</p>
      </div>
      <span className={styles.practiceArrow}>→</span>
    </motion.a>
  )
}

function PracticesSection({ section, progress, sectionIndex, totalSections }) {
  const sectionStart = sectionIndex / totalSections
  const sectionEnd = (sectionIndex + 1) / totalSections

  return (
    <div className={`${styles.section} ${styles.practicesSection}`}>
      <div className={styles.practicesHeader}>
        <span className={styles.practicesLabel}>State of the Art</span>
        <h2 className={styles.practicesTitle}>
          {section.title}
          <br />
          <span className={styles.practicesTitleAccent}>{section.titleAccent}</span>
        </h2>
      </div>

      <div className={styles.practicesList}>
        {section.practices.map((practice, i) => (
          <PracticeCard
            key={practice.name}
            practice={practice}
            index={i}
            progress={progress}
            sectionStart={sectionStart}
            sectionEnd={sectionEnd}
          />
        ))}
      </div>
    </div>
  )
}

function CTASection({ section, imageParallax, imageScale }) {
  return (
    <div className={`${styles.section} ${styles.ctaSection}`}>
      <motion.div className={styles.ctaBackground} style={{ x: imageParallax, scale: imageScale }}>
        <img
          src={section.image}
          alt=""
          className={styles.ctaImage}
        />
      </motion.div>

      <div className={styles.ctaContent}>
        <h2 className={styles.ctaTitle}>
          {section.title}
          <br />
          <span className={styles.ctaTitleAccent}>{section.titleAccent}</span>
        </h2>

        <p className={styles.ctaDescription}>{section.description}</p>

        <div className={styles.ctaActions}>
          <MagneticButton
            href="#"
            className={styles.ctaPrimary}
            strength={0.4}
          >
            Get Involved
            <span>→</span>
          </MagneticButton>
          <MagneticButton
            href="#"
            className={styles.ctaSecondary}
            strength={0.4}
          >
            Learn More
          </MagneticButton>
        </div>

        <div className={styles.ctaFooter}>
          <span>Green Globe © 2024</span>
          <span>Photos by Pexels</span>
        </div>
      </div>
    </div>
  )
}
