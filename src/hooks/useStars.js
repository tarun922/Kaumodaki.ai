import { useEffect, useState } from 'react'
import { SITE } from '../data/site.js'
// Live star count from GitHub; silently shows nothing if offline or rate-limited.
export default function useStars() {
  const [stars, setStars] = useState(null)
  useEffect(() => {
    fetch(`https://api.github.com/repos/${SITE.repo}`)
      .then(r => (r.ok ? r.json() : null))
      .then(d => d && setStars(d.stargazers_count))
      .catch(() => {})
  }, [])
  return stars
}
