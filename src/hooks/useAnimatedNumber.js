import { useState, useEffect, useRef } from "react"

/**
 * Smoothly interpolates a numeric value whenever it changes,
 * using requestAnimationFrame with an ease-out cubic curve.
 */
export function useAnimatedNumber(target, duration = 380) {
  const numericTarget = Number.isFinite(Number(target)) ? Number(target) : 0
  const [displayValue, setDisplayValue] = useState(numericTarget)
  const currentRef = useRef(numericTarget)

  useEffect(() => {
    const startValue = currentRef.current
    if (startValue === numericTarget) return

    let frameId = null
    let startTime = null

    function step(timestamp) {
      if (startTime === null) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const next = startValue + (numericTarget - startValue) * eased

      currentRef.current = next
      setDisplayValue(next)

      if (progress < 1) {
        frameId = requestAnimationFrame(step)
      } else {
        currentRef.current = numericTarget
        setDisplayValue(numericTarget)
      }
    }

    frameId = requestAnimationFrame(step)
    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId)
    }
  }, [numericTarget, duration])

  return displayValue
}
