import { useState, useEffect } from 'react'

const PEXELS_API_KEY = 'YOUR_PEXELS_API_KEY' // User needs to add their key

// Fallback images for when API key is not set
const FALLBACK_IMAGES = [
  { id: 1, src: { large2x: 'https://images.pexels.com/photos/957024/forest-trees-perspective-bright-957024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750', medium: 'https://images.pexels.com/photos/957024/forest-trees-perspective-bright-957024.jpeg?auto=compress&cs=tinysrgb&w=640' }, alt: 'Forest', photographer: 'Felix Mittermeier' },
  { id: 2, src: { large2x: 'https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750', medium: 'https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?auto=compress&cs=tinysrgb&w=640' }, alt: 'Mountain Lake', photographer: 'James Wheeler' },
  { id: 3, src: { large2x: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750', medium: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=640' }, alt: 'Green Leaves', photographer: 'Cátia Matos' },
  { id: 4, src: { large2x: 'https://images.pexels.com/photos/1423600/pexels-photo-1423600.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750', medium: 'https://images.pexels.com/photos/1423600/pexels-photo-1423600.jpeg?auto=compress&cs=tinysrgb&w=640' }, alt: 'Waterfall', photographer: 'Rifqi Ramadhan' },
  { id: 5, src: { large2x: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750', medium: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=640' }, alt: 'Sunrise', photographer: 'Pixabay' },
  { id: 6, src: { large2x: 'https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750', medium: 'https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=640' }, alt: 'Ocean', photographer: 'Matt Hardy' },
  { id: 7, src: { large2x: 'https://images.pexels.com/photos/1671324/pexels-photo-1671324.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750', medium: 'https://images.pexels.com/photos/1671324/pexels-photo-1671324.jpeg?auto=compress&cs=tinysrgb&w=640' }, alt: 'Autumn Forest', photographer: 'Valiphotos' },
  { id: 8, src: { large2x: 'https://images.pexels.com/photos/1308881/pexels-photo-1308881.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750', medium: 'https://images.pexels.com/photos/1308881/pexels-photo-1308881.jpeg?auto=compress&cs=tinysrgb&w=640' }, alt: 'Green Field', photographer: 'Johannes Plenio' },
]

export function usePexels(query = 'nature ecology', perPage = 8) {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchImages() {
      // Use fallback if no API key
      if (PEXELS_API_KEY === 'YOUR_PEXELS_API_KEY') {
        setImages(FALLBACK_IMAGES)
        setLoading(false)
        return
      }

      try {
        const response = await fetch(
          `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${perPage}&orientation=landscape`,
          {
            headers: {
              Authorization: PEXELS_API_KEY,
            },
          }
        )

        if (!response.ok) {
          throw new Error('Failed to fetch images')
        }

        const data = await response.json()
        setImages(data.photos)
      } catch (err) {
        setError(err.message)
        setImages(FALLBACK_IMAGES)
      } finally {
        setLoading(false)
      }
    }

    fetchImages()
  }, [query, perPage])

  return { images, loading, error }
}
