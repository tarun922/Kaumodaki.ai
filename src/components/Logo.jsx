// The Kaumodaki mascot (public/logo.svg). Decorative, so no alt text.
export default function Logo({ size = 30 }) {
  return <img className="logo" src={`${import.meta.env.BASE_URL}logo.svg`} width={size} height={Math.round((size * 235) / 270)} alt="" aria-hidden="true" />
}
