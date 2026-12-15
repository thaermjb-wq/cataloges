// The academy's mark: a cut-gem oil drop. Ten facets catch the light from the upper
// left; the seam between the lit and shaded halves zigzags like a lightning bolt, so the
// one shape says oil and gas, electrical, and the 3D modelling the academy teaches with.
const FACETS: [string, string][] = [
  ['M32 3.5L18.5 27L29 29Z', '#ffd3a6'],
  ['M18.5 27L13 41L29 29Z', '#ffb26a'],
  ['M13 41L35.5 42L29 29Z', '#ff9a42'],
  ['M13 41L19.5 54.5L35.5 42Z', '#ff8526'],
  ['M19.5 54.5L32 60.5L35.5 42Z', '#f26b10'],
  ['M32 3.5L29 29L45.5 27Z', '#ff902f'],
  ['M29 29L51 41L45.5 27Z', '#f3751b'],
  ['M29 29L35.5 42L51 41Z', '#e0600e'],
  ['M35.5 42L44.5 54.5L51 41Z', '#c94f0a'],
  ['M35.5 42L32 60.5L44.5 54.5Z', '#a63d06'],
]

export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {FACETS.map(([p, f]) => <path key={p} d={p} fill={f} stroke={f} strokeWidth=".35" strokeLinejoin="round" />)}
      <path d="M32 3.5 29 29 35.5 42 32 60.5" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth=".8" strokeLinejoin="round" />
      <path className="logo-glint" d="M22 15.5l1 3.2 3.2 1-3.2 1-1 3.2-1-3.2-3.2-1 3.2-1z" fill="#fff" />
    </svg>
  )
}

export default function Logo({ name, tag }: { name: [string, string]; tag: string }) {
  return (
    <span className="logo">
      <LogoMark />
      <span className="logo-t"><span className="logo-n"><b>{name[0]}</b><span>{name[1]}</span></span><small>{tag}</small></span>
    </span>
  )
}
