import React from 'react'
import './Header.css'

export const Header = ({ onToggleAutoRefresh, autoRefreshEnabled }) => {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="logo-section">
          <h1 className="app-title">
            <span className="brand-icon">⚡</span>
            KillShill
          </h1>
          <p className="app-subtitle">Trading Signal Tracker</p>
        </div>

        <div className="header-controls">
          <button
            className={`auto-refresh-toggle ${autoRefreshEnabled ? 'active' : ''}`}
            onClick={onToggleAutoRefresh}
            title={autoRefreshEnabled ? 'Disable auto-refresh' : 'Enable auto-refresh (15s)'}
          >
            <span className="toggle-icon">
              {autoRefreshEnabled ? '⏸' : '▶'}
            </span>
            <span className="toggle-text">
              {autoRefreshEnabled ? 'Auto-Refresh ON' : 'Auto-Refresh OFF'}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
