import { useRef } from 'react'
// press and hold (or right-click) a box for "Ask about this"; a hold is not also a tap
export function useHold(onHold: (k: string) => void) {
  const t = useRef(0), at = useRef<[number, number]>([0, 0]), t0 = useRef(0)
  const stop = () => { window.clearTimeout(t.current); t.current = 0 }
  return (k: string) => ({
    onPointerDown: (e: React.PointerEvent) => { at.current = [e.clientX, e.clientY]; stop(); t0.current = performance.now(); t.current = window.setTimeout(() => { t.current = 0; onHold(k); navigator.vibrate?.(15) }, 480) },
    onPointerMove: (e: React.PointerEvent) => { if (Math.abs(e.clientX - at.current[0]) + Math.abs(e.clientY - at.current[1]) > 10) stop() },
    // a busy page (a large 3D scene) can delay the timer past the release: a press that lasted long enough still counts
    onPointerUp: () => { const held = t.current && performance.now() - t0.current >= 480; stop(); if (held) onHold(k) },
    onPointerLeave: stop, onPointerCancel: stop,
    onContextMenu: (e: React.MouseEvent) => { e.preventDefault(); stop(); onHold(k) },
  })
}
