import { useEffect, useState } from 'react'

/** Returns the id of the section currently in view */
export function useScrollSpy(ids: string[], rootMargin = '-50% 0px -50% 0px') {
  const [activeId, setActiveId] = useState(ids[0] ?? '')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }
      },
      { rootMargin },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [ids, rootMargin])

  return activeId
}
