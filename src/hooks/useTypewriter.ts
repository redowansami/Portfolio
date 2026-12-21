import { useEffect, useState } from 'react'

type Options = {
  typeSpeed?: number
  deleteSpeed?: number
  pauseMs?: number
}

/** Types each word, pauses, backspaces it, then moves to the next word */
export function useTypewriter(
  words: string[],
  { typeSpeed = 90, deleteSpeed = 45, pauseMs = 1400 }: Options = {},
) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index]
    const finished = !deleting && text === word
    const delay = finished ? pauseMs : deleting ? deleteSpeed : typeSpeed

    const id = setTimeout(() => {
      if (finished) {
        setDeleting(true)
      } else if (deleting && text === '') {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)))
      }
    }, delay)

    return () => clearTimeout(id)
  }, [words, index, text, deleting, typeSpeed, deleteSpeed, pauseMs])

  return text
}
