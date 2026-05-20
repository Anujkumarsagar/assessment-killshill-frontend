import React, { useState } from 'react'
import { validateSignalInput } from '../utils/calculations'
import './SignalForm.css'

export const SignalForm = ({ onSubmit, loading = false }) => {
  const [formData, setFormData] = useState({
    symbol: '',
    direction: 'BUY',
    entry_price: '',
    stop_loss: '',
    target_price: '',
    entry_time: new Date().toISOString().slice(0, 16),
    expiry_time: ''
  })

  const [errors, setErrors] = useState({})
  const [submitMessage, setSubmitMessage] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitMessage(null)

    // Validate form
    const validation = validateSignalInput(formData)
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    try {
      const submitData = {
        ...formData,
        entry_price: parseFloat(formData.entry_price),
        stop_loss: parseFloat(formData.stop_loss),
        target_price: parseFloat(formData.target_price),
        entry_time: new Date(formData.entry_time).toISOString(),
        expiry_time: new Date(formData.expiry_time).toISOString()
      }

      await onSubmit(submitData)

      // Reset form
      setFormData({
        symbol: '',
        direction: 'BUY',
        entry_price: '',
        stop_loss: '',
        target_price: '',
        entry_time: new Date().toISOString().slice(0, 16),
        expiry_time: ''
      })
      setErrors({})
      setSubmitMessage({ type: 'success', text: 'Signal created successfully!' })

      // Clear success message after 3 seconds
      setTimeout(() => setSubmitMessage(null), 3000)
    } catch (error) {
      setSubmitMessage({
        type: 'error',
        text: error.message || 'Failed to create signal'
      })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="signal-form">
      <h2 className="form-title">Create Trading Signal</h2>

      {submitMessage && (
        <div className={`submit-message ${submitMessage.type}`}>
          {submitMessage.text}
        </div>
      )}

      <div className="form-grid">
        {/* Symbol */}
        <div className="form-group">
          <label htmlFor="symbol">Trading Pair *</label>
          <input
            type="text"
            id="symbol"
            name="symbol"
            value={formData.symbol}
            onChange={handleChange}
            placeholder="e.g., BTCUSDT, ETHUSDT"
            className={errors.symbol ? 'error' : ''}
          />
          {errors.symbol && <span className="error-text">{errors.symbol}</span>}
        </div>

        {/* Direction */}
        <div className="form-group">
          <label htmlFor="direction">Direction *</label>
          <select
            id="direction"
            name="direction"
            value={formData.direction}
            onChange={handleChange}
            className={errors.direction ? 'error' : ''}
          >
            <option value="BUY">BUY</option>
            <option value="SELL">SELL</option>
          </select>
          {errors.direction && <span className="error-text">{errors.direction}</span>}
        </div>

        {/* Entry Price */}
        <div className="form-group">
          <label htmlFor="entry_price">Entry Price *</label>
          <input
            type="number"
            id="entry_price"
            name="entry_price"
            value={formData.entry_price}
            onChange={handleChange}
            placeholder="0.00"
            step="0.00000001"
            className={errors.entry_price ? 'error' : ''}
          />
          {errors.entry_price && <span className="error-text">{errors.entry_price}</span>}
        </div>

        {/* Stop Loss */}
        <div className="form-group">
          <label htmlFor="stop_loss">Stop Loss *</label>
          <input
            type="number"
            id="stop_loss"
            name="stop_loss"
            value={formData.stop_loss}
            onChange={handleChange}
            placeholder="0.00"
            step="0.00000001"
            className={errors.stop_loss ? 'error' : ''}
          />
          {errors.stop_loss && <span className="error-text">{errors.stop_loss}</span>}
        </div>

        {/* Target Price */}
        <div className="form-group">
          <label htmlFor="target_price">Target Price *</label>
          <input
            type="number"
            id="target_price"
            name="target_price"
            value={formData.target_price}
            onChange={handleChange}
            placeholder="0.00"
            step="0.00000001"
            className={errors.target_price ? 'error' : ''}
          />
          {errors.target_price && <span className="error-text">{errors.target_price}</span>}
        </div>

        {/* Entry Time */}
        <div className="form-group">
          <label htmlFor="entry_time">Entry Time</label>
          <input
            type="datetime-local"
            id="entry_time"
            name="entry_time"
            value={formData.entry_time}
            onChange={handleChange}
            className={errors.entry_time ? 'error' : ''}
          />
          {errors.entry_time && <span className="error-text">{errors.entry_time}</span>}
        </div>

        {/* Expiry Time */}
        <div className="form-group">
          <label htmlFor="expiry_time">Expiry Time *</label>
          <input
            type="datetime-local"
            id="expiry_time"
            name="expiry_time"
            value={formData.expiry_time}
            onChange={handleChange}
            className={errors.expiry_time ? 'error' : ''}
          />
          {errors.expiry_time && <span className="error-text">{errors.expiry_time}</span>}
        </div>
      </div>

      <button
        type="submit"
        className="submit-button"
        disabled={loading}
      >
        {loading ? 'Creating Signal...' : 'Create Signal'}
      </button>
    </form>
  )
}
