import { TOPICS } from '../content/scenes'
import { useProgress } from '../lib/progress'
import Lesson from './Lesson'

// Oil and gas 101 as an illustrated lecture. Progress counts the six chapters of the old player.
export default function Explainer() {
  const { seeChapter } = useProgress()
  const n = TOPICS.og101.slides.length
  return <Lesson topic={TOPICS.og101} onSlide={i => seeChapter(Math.min(5, Math.floor((i * 6) / n)))} />
}
