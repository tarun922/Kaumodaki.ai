// Renders `code` spans inside a plain string.
export default function Inline({ text }) {
  return text.split('`').map((p, i) => (i % 2 ? <code key={i}>{p}</code> : p))
}
