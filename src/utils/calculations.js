// ROI Calculation
export const calculateROI = (currentPrice, entryPrice, direction) => {
  if (!currentPrice || !entryPrice || entryPrice === 0) return 0

  const roi = direction === 'BUY'
    ? ((currentPrice - entryPrice) / entryPrice) * 100
    : ((entryPrice - currentPrice) / entryPrice) * 100

  return parseFloat(roi.toFixed(2))
}

// Status determination
export const determineStatus = (signal, currentPrice) => {
  const now = new Date().getTime()
  const expiryTime = new Date(signal.expiry_time).getTime()

  if (now > expiryTime) {
    return 'EXPIRED'
  }

  if (signal.direction === 'BUY') {
    if (currentPrice >= signal.target_price) {
      return 'TARGET_HIT'
    }
    if (currentPrice <= signal.stop_loss) {
      return 'STOPLOSS_HIT'
    }
  } else {
    // SELL
    if (currentPrice <= signal.target_price) {
      return 'TARGET_HIT'
    }
    if (currentPrice >= signal.stop_loss) {
      return 'STOPLOSS_HIT'
    }
  }

  return 'OPEN'
}

// Time remaining calculation
export const getTimeRemaining = (expiryTime) => {
  const now = new Date().getTime()
  const expiry = new Date(expiryTime).getTime()
  const diff = expiry - now

  if (diff <= 0) {
    return { expired: true, display: 'Expired' }
  }

  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)

  return {
    expired: false,
    display: `${hours}h ${minutes}m ${seconds}s`,
    total: diff
  }
}

// Format currency
export const formatCurrency = (value, decimals = 2) => {
  if (typeof value !== 'number') return '$0.00'
  return '$' + value.toFixed(decimals)
}

// Format percentage
export const formatPercentage = (value, decimals = 2) => {
  if (typeof value !== 'number') return '0.00%'
  const color = value >= 0 ? 'text-green-500' : 'text-red-500'
  return {
    value: value.toFixed(decimals) + '%',
    color
  }
}

// Validate signal data
export const validateSignalInput = (signal) => {
  const errors = {}

  if (!signal.symbol || signal.symbol.trim() === '') {
    errors.symbol = 'Symbol is required'
  }

  if (!signal.direction || !['BUY', 'SELL'].includes(signal.direction)) {
    errors.direction = 'Direction must be BUY or SELL'
  }

  if (!signal.entry_price || signal.entry_price <= 0) {
    errors.entry_price = 'Entry price must be greater than 0'
  }

  if (!signal.stop_loss || signal.stop_loss <= 0) {
    errors.stop_loss = 'Stop loss must be greater than 0'
  }

  if (!signal.target_price || signal.target_price <= 0) {
    errors.target_price = 'Target price must be greater than 0'
  }

  // Validate based on direction
  if (signal.direction === 'BUY') {
    if (signal.stop_loss >= signal.entry_price) {
      errors.stop_loss = 'Stop loss must be less than entry price for BUY'
    }
    if (signal.target_price <= signal.entry_price) {
      errors.target_price = 'Target price must be greater than entry price for BUY'
    }
  } else if (signal.direction === 'SELL') {
    if (signal.stop_loss <= signal.entry_price) {
      errors.stop_loss = 'Stop loss must be greater than entry price for SELL'
    }
    if (signal.target_price >= signal.entry_price) {
      errors.target_price = 'Target price must be less than entry price for SELL'
    }
  }

  if (!signal.entry_time) {
    errors.entry_time = 'Entry time is required'
  } else {
    const entryTime = new Date(signal.entry_time).getTime()
    if (entryTime > new Date().getTime()) {
      // Optional: Can allow future entry times
    }
  }

  if (!signal.expiry_time) {
    errors.expiry_time = 'Expiry time is required'
  } else {
    const expiryTime = new Date(signal.expiry_time).getTime()
    const entryTime = new Date(signal.entry_time).getTime()
    if (expiryTime <= entryTime) {
      errors.expiry_time = 'Expiry time must be after entry time'
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}
