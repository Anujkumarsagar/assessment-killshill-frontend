import { useEffect, useCallback } from 'react'

export const useAutoRefresh = (callback, interval = 15000, enabled = true) => {
  const executeCallback = useCallback(() => {
    if (callback) {
      callback()
    }
  }, [callback])

  useEffect(() => {
    if (!enabled) return

    // Execute immediately on mount
    executeCallback()

    // Set up interval
    const intervalId = setInterval(executeCallback, interval)

    return () => clearInterval(intervalId)
  }, [interval, enabled, executeCallback])

  return { executeCallback }
}
