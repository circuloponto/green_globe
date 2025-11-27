import { motion } from 'framer-motion'
import styles from './Footer.module.css'

const footerLinks = [
  {
    title: 'Explore',
    links: [
      { label: 'Our Story', href: '#story' },
      { label: 'Gallery', href: '#gallery' },
      { label: 'Practices', href: '#practices' },
      { label: 'Take Action', href: '#action' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Research', href: '#' },
      { label: 'Reports', href: '#' },
      { label: 'News', href: '#' },
      { label: 'Events', href: '#' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Contact', href: '#' },
      { label: 'Newsletter', href: '#' },
      { label: 'Partnerships', href: '#' },
      { label: 'Careers', href: '#' },
    ],
  },
]

const socialLinks = [
  { label: 'Twitter', href: '#', icon: '𝕏' },
  { label: 'Instagram', href: '#', icon: '📷' },
  { label: 'LinkedIn', href: '#', icon: '💼' },
  { label: 'YouTube', href: '#', icon: '▶️' },
]

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo}>
              <span className={styles.logoIcon}>🌿</span>
              <span className={styles.logoText}>Green Globe</span>
            </a>
            <p className={styles.tagline}>
              Inspiring action for a sustainable future.
            </p>
          </div>

          <div className={styles.links}>
            {footerLinks.map((group) => (
              <div key={group.title} className={styles.linkGroup}>
                <h4 className={styles.linkTitle}>{group.title}</h4>
                <ul className={styles.linkList}>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <motion.a
                        href={link.href}
                        className={styles.link}
                        whileHover={{ x: 5 }}
                      >
                        {link.label}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.social}>
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                className={styles.socialLink}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label={link.label}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>

          <div className={styles.legal}>
            <span>© 2024 Green Globe. All rights reserved.</span>
            <span className={styles.divider}>|</span>
            <a href="#" className={styles.legalLink}>Privacy Policy</a>
            <span className={styles.divider}>|</span>
            <a href="#" className={styles.legalLink}>Terms of Service</a>
          </div>

          <div className={styles.credit}>
            <span>Photos by </span>
            <a
              href="https://www.pexels.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.creditLink}
            >
              Pexels
            </a>
          </div>
        </div>
      </div>

      <div className={styles.decoration}>
        <motion.div
          className={styles.leaf}
          animate={{
            y: [0, -10, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          🍃
        </motion.div>
      </div>
    </footer>
  )
}
