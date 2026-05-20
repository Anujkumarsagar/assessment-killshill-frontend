import React, { useState, useEffect } from 'react'
import { getTimeRemaining } from '../utils/calculations'
import { SignalTableRow } from './SignalTableRow'
import './SignalDashboard.css'

export const SignalDashboard = ({ signals = [], onDelete, loading, autoRefreshEnabled }) => {
  const [timeUpdates, setTimeUpdates] = useState({})

  useEffect(() => {
    if (!autoRefreshEnabled) return

    // Update times every second
    const timer = setInterval(() => {
      const updates = {}
      signals.forEach(signal => {
        updates[signal.id] = getTimeRemaining(signal.expiry_time)
      })
      setTimeUpdates(updates)
    }, 1000)

    return () => clearInterval(timer)
  }, [signals, autoRefreshEnabled])

  if (loading && signals.length === 0) {
    return (
      <div className="dashboard-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading signals...</p>
        </div>
      </div>
    )
  }

  if (signals.length === 0) {
    return (
      <div className="dashboard-container">
        <div className="empty-state">
          <h3>No Signals Yet</h3>
          <p>Create your first trading signal to get started</p>
        </div>
      </div>
    )
  }

  const activeSignals = signals.filter(s => s.status === 'OPEN')
  const closedSignals = signals.filter(s => s.status !== 'OPEN')

  return (
    <div className="dashboard-container">
      <div className="dashboard-stats">
        <div className="stat-card">
          <span className="stat-label">Total Signals</span>
          <span className="stat-value">{signals.length}</span>
        </div>
        <div className="stat-card active">
          <span className="stat-label">Active</span>
          <span className="stat-value">{activeSignals.length}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Closed</span>
          <span className="stat-value">{closedSignals.length}</span>
        </div>
      </div>

      <div className="dashboard-header">
        <h2>Signal Dashboard</h2>
        <span className={`refresh-indicator ${autoRefreshEnabled ? 'enabled' : 'disabled'}`}>
          {autoRefreshEnabled && <span className="pulse"></span>}
          Auto-refresh: {autoRefreshEnabled ? 'ON (15s)' : 'OFF'}
        </span>
      </div>

      <div className="signals-table-wrapper">
        <table className="signals-table">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Direction</th>
              <th>Entry Price</th>
              <th>Current Price</th>
              <th>Target</th>
              <th>Stop Loss</th>
              <th>ROI %</th>
              <th>Status</th>
              <th>Time Remaining</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {signals.map(signal => (
              <SignalTableRow
                key={signal.id}
                signal={signal}
                timeRemaining={timeUpdates[signal.id]}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>

      <div className="dashboard-footer">
        <p className="footer-text">
          Last updated: {new Date().toLocaleTimeString()}
        </p>
      </div>
    </div>
  )
}
