import useTilt from '../hooks/useTilt.js'

export default function ShotFrame({ shot }) {
  const tilt = useTilt(5)
  return (
    <div className="shot" {...tilt}>
      <img src={`${import.meta.env.BASE_URL}${shot.src}`} alt={shot.alt} loading="lazy" />
      <span className="shine" aria-hidden />
    </div>
  )
}
