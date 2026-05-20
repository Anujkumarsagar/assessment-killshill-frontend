import { useState, useEffect, useCallback } from 'react'
import { signalAPI } from '../services/api'

export const useSignals = (autoRefreshInterval = null) => {
  const [signals, setSignals] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchSignals = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await signalAPI.getAllSignals()
      setSignals(Array.isArray(data) ? data : data.signals || [])
    } catch (err) {
      setError(err.message || 'Failed to fetch signals')
      console.error('[v0] Error fetching signals:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  // Auto-refresh effect
  useEffect(() => {
    if (!autoRefreshInterval) {
      // Fetch once on mount
      fetchSignals()
      return
    }

    // Fetch immediately
    fetchSignals()

    // Set up interval for auto-refresh
    const intervalId = setInterval(() => {
      fetchSignals()
    }, autoRefreshInterval)

    return () => clearInterval(intervalId)
  }, [autoRefreshInterval, fetchSignals])

  const createSignal = useCallback(async (signalData) => {
    setLoading(true)
    setError(null)
    try {
      const newSignal = await signalAPI.createSignal(signalData)
      setSignals(prev => [...prev, newSignal])
      return newSignal
    } catch (err) {
      setError(err.message || 'Failed to create signal')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const deleteSignal = useCallback(async (id) => {
    setLoading(true)
    setError(null)
    try {
      await signalAPI.deleteSignal(id)
      setSignals(prev => prev.filter(s => s.id !== id))
    } catch (err) {
      setError(err.message || 'Failed to delete signal')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const updateSignalStatus = useCallback(async (id) => {
    try {
      const status = await signalAPI.getSignalStatus(id)
      setSignals(prev =>
        prev.map(s => s.id === id ? { ...s, ...status } : s)
      )
      return status
    } catch (err) {
      console.error('[v0] Error updating signal status:', err)
    }
  }, [])

  return {
    signals,
    loading,
    error,
    fetchSignals,
    createSignal,
    deleteSignal,
    updateSignalStatus
  }
}
