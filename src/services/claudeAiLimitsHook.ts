import { useEffect, useState } from 'react'
import {
  type AstraAILimits,
  currentLimits,
  statusListeners,
} from './claudeAiLimits.js'

export function useAstraAiLimits(): AstraAILimits {
  const [limits, setLimits] = useState<AstraAILimits>({ ...currentLimits })

  useEffect(() => {
    const listener = (newLimits: AstraAILimits) => {
      setLimits({ ...newLimits })
    }
    statusListeners.add(listener)

    return () => {
      statusListeners.delete(listener)
    }
  }, [])

  return limits
}
