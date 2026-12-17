// The academy's logo: the EX mark (ink loop and X with an amber swoosh) and the EX ACADEMY wordmark,
// drawn from the owner's artwork as vectors so they stay sharp and follow the light and dark themes.
import { MARK, SWOOSH, WORD } from './logoPaths'

export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg className="logo-mark" height={size} viewBox="0 9 310 129" aria-hidden="true" focusable="false">
      <path d={MARK} fill="currentColor" fillRule="evenodd" />
      <path d={SWOOSH} fill="var(--brand-amber)" />
    </svg>
  )
}

export function LogoWord({ size = 18 }: { size?: number }) {
  return (
    <svg className="logo-word" height={size} viewBox="356 32 816 77" aria-hidden="true" focusable="false">
      <path d={WORD} fill="currentColor" fillRule="evenodd" />
    </svg>
  )
}

export default function Logo({ tag }: { tag: string }) {
  return (
    <span className="logo">
      <LogoMark size={34} />
      <span className="logo-t"><LogoWord size={17} /><small>{tag}</small></span>
    </span>
  )
}
