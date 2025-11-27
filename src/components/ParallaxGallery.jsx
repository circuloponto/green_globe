import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { usePexels } from '../hooks/usePexels'
import styles from './ParallaxGallery.module.css'

export function ParallaxGallery() {
  const containerRef = useRef(null)
  const { images, loading } = usePexels('nature forest ecology', 8)
  const [selectedImage, setSelectedImage] = useState(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -100])
  const y4 = useTransform(scrollYProgress, [0, 1], [0, -300])

  const columns = [
    { y: y1, images: images.slice(0, 2) },
    { y: y2, images: images.slice(2, 4) },
    { y: y3, images: images.slice(4, 6) },
    { y: y4, images: images.slice(6, 8) },
  ]

  return (
    <section id="gallery" ref={containerRef} className={styles.gallery}>
      <div className={styles.header}>
        <motion.span
          className={styles.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Gallery
        </motion.span>
        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Nature's
          <br />
          <span className={styles.titleAccent}>Masterpieces</span>
        </motion.h2>
      </div>

      <div className={styles.grid}>
        {columns.map((column, columnIndex) => (
          <motion.div
            key={columnIndex}
            className={styles.column}
            style={{ y: column.y }}
          >
            {column.images.map((image, imageIndex) => (
              <GalleryImage
                key={image.id}
                image={image}
                index={columnIndex * 2 + imageIndex}
                onClick={() => setSelectedImage(image)}
              />
            ))}
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedImage && (
          <Lightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}

function GalleryImage({ image, index, onClick }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className={styles.imageWrapper}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      data-cursor-hover
    >
      <motion.div
        className={styles.imageContainer}
        animate={{ scale: isHovered ? 1.05 : 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <img
          src={image.src.large2x || image.src.medium}
          alt={image.alt}
          className={styles.image}
          loading="lazy"
        />
        <motion.div
          className={styles.imageOverlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <span className={styles.viewText}>View</span>
          <span className={styles.photographer}>📷 {image.photographer}</span>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function Lightbox({ image, onClose }) {
  return (
    <motion.div
      className={styles.lightbox}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className={styles.lightboxContent}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.src.large2x}
          alt={image.alt}
          className={styles.lightboxImage}
        />
        <div className={styles.lightboxInfo}>
          <span className={styles.lightboxPhotographer}>
            Photo by {image.photographer}
          </span>
        </div>
        <button className={styles.closeButton} onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </motion.div>
    </motion.div>
  )
}
