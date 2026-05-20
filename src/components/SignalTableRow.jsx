import React from 'react'
import { calculateROI, getTimeRemaining } from '../utils/calculations'
import './SignalTableRow.css'

export const SignalTableRow = ({ signal, timeRemaining, onDelete }) => {
  const roi = calculateROI(signal.current_price || signal.entry_price, signal.entry_price, signal.direction)
  const time = timeRemaining || getTimeRemaining(signal.expiry_time)

  const getStatusClass = (status) => {
    switch (status) {
      case 'OPEN':
        return 'status-open'
      case 'TARGET_HIT':
        return 'status-target-hit'
      case 'STOPLOSS_HIT':
        return 'status-stoploss-hit'
      case 'EXPIRED':
        return 'status-expired'
      default:
        return ''
    }
  }

  const getRoiClass = (roi) => {
    if (roi > 0) return 'roi-positive'
    if (roi < 0) return 'roi-negative'
    return 'roi-neutral'
  }

  const handleDelete = async () => {
    if (window.confirm(`Delete signal ${signal.symbol}?`)) {
      try {
        await onDelete(signal.id)
      } catch (error) {
        alert('Failed to delete signal: ' + error.message)
      }
    }
  }

  return (
    <tr className="signal-row">
      <td className="symbol-cell">
        <strong>{signal.symbol}</strong>
      </td>
      <td className={`direction-cell direction-${signal.direction.toLowerCase()}`}>
        {signal.direction}
      </td>
      <td className="price-cell">
        ${parseFloat(signal.entry_price).toFixed(2)}
      </td>
      <td className="price-cell">
        ${parseFloat(signal.current_price || signal.entry_price).toFixed(2)}
      </td>
      <td className="price-cell target-cell">
        ${parseFloat(signal.target_price).toFixed(2)}
      </td>
      <td className="price-cell stoploss-cell">
        ${parseFloat(signal.stop_loss).toFixed(2)}
      </td>
      <td className={`roi-cell ${getRoiClass(roi)}`}>
        <span className="roi-value">
          {roi >= 0 ? '+' : ''}{roi.toFixed(2)}%
        </span>
      </td>
      <td>
        <span className={`status-badge ${getStatusClass(signal.status)}`}>
          {signal.status}
        </span>
      </td>
      <td className="time-cell">
        <span className={time.expired ? 'expired' : ''}>
          {time.display}
        </span>
      </td>
      <td className="action-cell">
        <button
          onClick={handleDelete}
          className="delete-button"
          title="Delete signal"
        >
          ✕
        </button>
      </td>
    </tr>
  )
}
