import { useEffect, useState } from 'react'

export function useActiveSection(ids: string[], options?: IntersectionObserverInit) {
  const [activeId, setActiveId] = useState(ids[0] ?? '')

  useEffect(() => {
    if (ids.length === 0) return

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))

        if (visible[0]?.target instanceof HTMLElement) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        root: null,
        threshold: [0.25, 0.45, 0.65, 0.85],
        ...(options ?? {}),
      },
    )

    for (const el of elements) observer.observe(el)

    return () => observer.disconnect()
  }, [ids, options])

  return activeId
}
