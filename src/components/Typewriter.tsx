import { useTypewriter } from '../hooks/useTypewriter'
import Cursor from './Cursor'

type TypewriterProps = {
  words: string[]
  className?: string
}

export default function Typewriter({ words, className = '' }: TypewriterProps) {
  const text = useTypewriter(words)

  return (
    <span className={className}>
      {/* Screen readers get the full list instead of the animation */}
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">{text}</span>
      <Cursor />
    </span>
  )
}
