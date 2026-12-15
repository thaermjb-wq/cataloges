import type { ReactNode } from 'react'

// Small drawing kit for the lesson illustrations. Neutral colours come from CSS classes so the
// drawings follow the light and dark themes; signal colours (Ex orange, safe blue) are fixed.
export const P = ({ id, children }: { id: string; children: ReactNode }) => <g data-p={id}>{children}</g>

type TP = { x: number; y: number; s?: number; w?: number; a?: 'start' | 'middle' | 'end'; c?: string; children: ReactNode }
// Arabic runs are wrapped in a right-to-left embedding so numbers and % sit correctly,
// without changing where the text is anchored.
export const bidi = (t: string) => (/[؀-ۿ]/.test(t) ? '\u202B' + t + '\u202C' : t)
export const T = ({ x, y, s = 16, w = 600, a = 'middle', c = 'i', children }: TP) => {
  const lines = typeof children === 'string' ? children.split('\n').map(bidi) : null
  return <text x={x} y={y} fontSize={s} fontWeight={w} textAnchor={a} className={'t ' + c}>
    {lines ? lines.map((l, i) => <tspan key={i} x={x} dy={i ? s * 1.2 : 0}>{l}</tspan>) : children}</text>
}

export const Defs = ({ children }: { children?: ReactNode }) => <defs>
  {(['i', 'a', 'b', 'g', 'r'] as const).map(c => <marker key={c} id={'ah-' + c} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" className={'mk-' + c} /></marker>)}
  <pattern id="hz" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#ff6a13" opacity=".12" /><line x1="0" y1="0" x2="0" y2="14" stroke="#ff6a13" strokeWidth="5" opacity=".35" /></pattern>
  <linearGradient id="stl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#eef1f3" /><stop offset="1" stopColor="#a9b2b9" /></linearGradient>
  {children}
</defs>

// Arrow: c = i (ink), a (accent), b (blue), g (green), r (red)
export const Ar = ({ d, c = 'i', w = 2.5, dash }: { d: string; c?: 'i' | 'a' | 'b' | 'g' | 'r'; w?: number; dash?: boolean }) =>
  <path d={d} className={'ar-' + c} strokeWidth={w} strokeDasharray={dash ? '7 6' : undefined} fill="none" markerEnd={`url(#ah-${c})`} />

// Rounded label box
export const Pill = ({ x, y, w, h = 34, fill = 'c', tc = 'i', s = 15, children }: { x: number; y: number; w: number; h?: number; fill?: string; tc?: string; s?: number; children: ReactNode }) =>
  <g><rect x={x} y={y} width={w} height={h} rx={h / 2} className={fill} /><T x={x + w / 2} y={y + h / 2 + s * 0.36} s={s} c={tc}>{children}</T></g>

// Card with a title and body lines
export const Card = ({ x, y, w, h, title, body, acc = '#ff6a13', s = 14 }: { x: number; y: number; w: number; h: number; title: string; body?: string; acc?: string; s?: number }) =>
  <g><rect x={x} y={y} width={w} height={h} rx={12} className="c" /><rect x={x} y={y + 10} width={5} height={h - 20} rx={2.5} fill={acc} />
    <T x={x + 18} y={y + 28} s={s + 3} w={700} a="start">{title}</T>
    {body && <T x={x + 18} y={y + 52} s={s} w={500} a="start" c="m">{body}</T>}</g>

export const Ground = ({ y = 440, w = 960 }: { y?: number; w?: number }) => <g><rect x={0} y={y} width={w} height={540 - y} className="soil" /><line x1={0} y1={y} x2={w} y2={y} className="o2" /></g>

// A simple gland at (x, y) pointing down
export const Gland = ({ x, y }: { x: number; y: number }) => <g><rect x={x - 9} y={y} width={18} height={10} className="brass" /><rect x={x - 7} y={y + 10} width={14} height={12} className="brass" /><rect x={x - 4} y={y + 22} width={8} height={26} className="cable" /></g>
