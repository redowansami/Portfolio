type RevealTextProps = {
  text: string
  /** Delay before the first word starts, in ms */
  delay?: number
  /** Extra delay between words, in ms */
  stagger?: number
}

/**
 * Splits text into words that slide up from behind a mask.
 * Starts when an ancestor with the `group` class gets data-visible="true".
 */
export default function RevealText({ text, delay = 0, stagger = 70 }: RevealTextProps) {
  const words = text.split(' ')

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <span
                className="inline-block translate-y-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[visible=true]:translate-y-0 motion-reduce:translate-y-0 motion-reduce:transition-none"
                style={{ transitionDelay: `${delay + i * stagger}ms` }}
              >
                {word}
              </span>
            </span>
            {i < words.length - 1 && ' '}
          </span>
        ))}
      </span>
    </>
  )
}
