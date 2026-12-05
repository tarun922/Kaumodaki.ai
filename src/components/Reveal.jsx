import useReveal from '../hooks/useReveal.js'
// Wrap anything: it eases in the first time it scrolls into view.
export default function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }) {
  const [ref, seen] = useReveal()
  return <Tag ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ '--rd': `${delay}ms` }}>{children}</Tag>
}
