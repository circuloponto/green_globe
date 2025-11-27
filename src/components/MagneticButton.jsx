import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

export function MagneticButton({ children, className, href, onClick, strength = 0.3 }) {
  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouse = (e) => {
    const { clientX, clientY } = e
    const { left, top, width, height } = ref.current.getBoundingClientRect()
    const middleX = clientX - (left + width / 2)
    const middleY = clientY - (top + height / 2)
    setPosition({ x: middleX * strength, y: middleY * strength })
  }

  const reset = () => {
    setPosition({ x: 0, y: 0 })
  }

  const { x, y } = position

  const Component = href ? motion.a : motion.button

  return (
    <Component
      ref={ref}
      className={className}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x, y }}
      transition={{ type: 'spring', stiffness: 350, damping: 15, mass: 0.5 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.span
        animate={{ x: x * 0.3, y: y * 0.3 }}
        transition={{ type: 'spring', stiffness: 350, damping: 15, mass: 0.5 }}
        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
      >
        {children}
      </motion.span>
    </Component>
  )
}
