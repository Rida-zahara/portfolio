import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export function useTyping(words: string[]) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) {
      const t = setInterval(() => setI((n) => (n + 1) % words.length), 2600)
      return () => clearInterval(t)
    }
    const word = words[i]
    const delay = !deleting && text === word ? 1400 : deleting ? 35 : 70
    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true)
      else if (deleting && text === '') { setDeleting(false); setI((n) => (n + 1) % words.length) }
      else setText(word.slice(0, text.length + (deleting ? -1 : 1)))
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, i, words, reduce])

  return reduce ? words[i] : text
}
