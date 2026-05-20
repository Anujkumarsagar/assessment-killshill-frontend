import React from 'react'
import { calculateROI } from '../utils/calculations'
import './ROICalculator.css'

export const ROICalculator = ({ signals = [] }) => {
  const calculateStats = () => {
    if (signals.length === 0) {
      return {
        totalSignals: 0,
        avgROI: 0,
        winRate: 0,
        totalProfit: 0,
        totalLoss: 0
      }
    }

    let wins = 0
    let losses = 0
    let totalROI = 0
    let totalProfit = 0
    let totalLoss = 0

    signals.forEach(signal => {
      const roi = calculateROI(signal.current_price || signal.entry_price, signal.entry_price, signal.direction)
      totalROI += roi

      if (roi > 0) {
        wins++
        totalProfit += roi
      } else if (roi < 0) {
        losses++
        totalLoss += Math.abs(roi)
      }
    })

    const totalTrades = wins + losses || 1
    const winRate = (wins / totalTrades) * 100

    return {
      totalSignals: signals.length,
      avgROI: totalROI / signals.length,
      winRate: winRate,
      wins,
      losses,
      totalProfit: totalProfit / signals.length,
      totalLoss: totalLoss / signals.length
    }
  }

  const stats = calculateStats()

  return (
    <div className="roi-calculator">
      <h3 className="calculator-title">ROI Calculation</h3>

      <div className="roi-info-box">
        <div className="roi-formula">
          <div className="formula-row">
            <span className="formula-label">BUY ROI</span>
            <code>(Current - Entry) / Entry x 100</code>
          </div>
          <div className="formula-row">
            <span className="formula-label">SELL ROI</span>
            <code>(Entry - Current) / Entry x 100</code>
          </div>
        </div>
      </div>

      <div className="roi-stats">
        <div className="roi-stat">
          <span className="stat-label">Total Signals</span>
          <span className="stat-number">{stats.totalSignals}</span>
        </div>

        <div className="roi-stat">
          <span className="stat-label">Avg ROI</span>
          <span className={`stat-number ${stats.avgROI >= 0 ? 'positive' : 'negative'}`}>
            {stats.avgROI >= 0 ? '+' : ''}{stats.avgROI.toFixed(2)}%
          </span>
        </div>

        <div className="roi-stat">
          <span className="stat-label">Win Rate</span>
          <span className="stat-number">{stats.winRate.toFixed(1)}%</span>
        </div>

        <div className="roi-stat">
          <span className="stat-label">Wins / Losses</span>
          <span className="stat-number">
            <span style={{ color: 'var(--success-green)' }}>{stats.wins}</span>
            {' / '}
            <span style={{ color: 'var(--error-red)' }}>{stats.losses}</span>
          </span>
        </div>
      </div>

      <div className="roi-note">
        <p>
          ROI is displayed to 2 decimal precision. All calculations are based on
          current price versus entry price.
        </p>
      </div>
    </div>
  )
}
