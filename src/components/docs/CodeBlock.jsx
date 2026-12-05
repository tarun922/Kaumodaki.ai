import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

export default function CodeBlock({ code, lang }) {
  const [ok, setOk] = useState(false)
  const copy = () => navigator.clipboard?.writeText(code).then(() => { setOk(true); setTimeout(() => setOk(false), 1600) })
  return (
    <div className="dcode">
      <div className="dcode-bar"><span>{lang || 'text'}</span><button onClick={copy} aria-label="Copy code">{ok ? <Check size={15} /> : <Copy size={15} />}</button></div>
      <pre>{code}</pre>
    </div>
  )
}
