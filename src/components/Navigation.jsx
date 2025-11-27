import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import styles from './Navigation.module.css'

export function Navigation({ currentSection = 0, totalSections = 8 }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  // Get scroll progress
  const { scrollYProgress } = useScroll()
  
  // Smooth the progress for a nicer animation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  const navItems = [
    { label: 'Introduction', number: '01', section: 0 },
    { label: 'The Awakening', number: '02', section: 1 },
    { label: 'Global Unity', number: '03', section: 2 },
    { label: 'Paris Agreement', number: '04', section: 3 },
    { label: 'Green Revolution', number: '05', section: 4 },
    { label: 'Gallery', number: '06', section: 5 },
    { label: 'Practices', number: '07', section: 6 },
    { label: 'Take Action', number: '08', section: 7 },
  ]

  const scrollToSection = (sectionIndex) => {
    const navWidth = 80 // matches --nav-width
    const gap = 60 // gap between sections
    const sectionWidth = window.innerWidth - navWidth
    
    // Total track width = all sections + gaps between them
    const totalTrackWidth = (sectionWidth * totalSections) + (gap * (totalSections - 1))
    // Max scroll = total track - one viewport
    const maxScrollX = totalTrackWidth - sectionWidth
    
    // Target X position for this section (left edge aligned)
    const targetX = sectionIndex * (sectionWidth + gap)
    
    // Convert X position to scroll progress (0 to 1)
    const scrollProgress = targetX / maxScrollX
    
    // Convert to actual scroll Y position
    const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight
    const targetScroll = scrollProgress * totalScrollHeight
    
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    })
    setIsMenuOpen(false)
  }

  return (
    <>
      {/* Vertical Left Sidebar */}
      <motion.nav
        className={styles.sidebar}
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <button onClick={() => scrollToSection(0)} className={styles.logo}>
          <img 
            src="/logo_green_globe.svg" 
            alt="Green Globe" 
            className={styles.logoIcon}
          />
          <span className={styles.logoText}>Green Globe</span>
        </button>

        {/* Progress Bar */}
        <div className={styles.progressWrapper}>
          <div className={styles.progressTrack}>
            <motion.div
              className={styles.progressFill}
              style={{ scaleY: smoothProgress }}
            />
          </div>
          <div className={styles.progressInfo}>
            <span className={styles.progressText}>
              {String(currentSection + 1).padStart(2, '0')}
            </span>
            <span className={styles.progressDivider}>/</span>
            <span className={styles.progressTotal}>
              {String(totalSections).padStart(2, '0')}
            </span>
          </div>
        </div>

        <button
          className={`${styles.menuButton} ${isMenuOpen ? styles.open : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </motion.nav>

      {/* Right Sidebar */}
      <motion.aside
        className={styles.rightSidebar}
        initial={{ x: 100 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.socialLinks}>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="Instagram"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="18" cy="6" r="1.5" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="LinkedIn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a 
            href="https://twitter.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="X / Twitter"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="Facebook"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
        </div>

        <div className={styles.rightDivider} />

        <div className={styles.actionLinks}>
          <button className={styles.actionButton} aria-label="Share">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
          </button>
          <a 
            href="mailto:hello@greenglobe.com" 
            className={styles.actionButton}
            aria-label="Contact"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M22 6l-10 7L2 6" />
            </svg>
          </a>
        </div>

        <span className={styles.rightLabel}>Follow Us</span>
      </motion.aside>

      {/* Full Screen Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className={styles.fullMenu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              className={styles.menuBackground}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              exit={{ scaleX: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
            
            <div className={styles.menuContent}>
              <div className={styles.menuHeader}>
                <span className={styles.menuLabel}>Navigation</span>
                <button
                  className={styles.closeButton}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Close
                </button>
              </div>

              <ul className={styles.menuList}>
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ delay: 0.05 * index, duration: 0.5 }}
                  >
                    <button
                      className={`${styles.menuLink} ${currentSection === item.section ? styles.menuLinkActive : ''}`}
                      onClick={() => scrollToSection(item.section)}
                    >
                      <span className={styles.menuNumber}>{item.number}</span>
                      <span className={styles.menuText}>{item.label}</span>
                    </button>
                  </motion.li>
                ))}
              </ul>

              <div className={styles.menuFooter}>
                <span>Green Globe © 2024</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
