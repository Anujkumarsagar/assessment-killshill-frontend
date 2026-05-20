import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Signal API endpoints
export const signalAPI = {
  // Create a new signal
  createSignal: async (signalData) => {
    try {
      const response = await apiClient.post('/signals', signalData)
      return response.data
    } catch (error) {
      console.error('Error creating signal:', error.response?.data || error.message)
      throw error
    }
  },

  // Get all signals
  getAllSignals: async () => {
    try {
      const response = await apiClient.get('/signals')
      return response.data
    } catch (error) {
      console.error('Error fetching signals:', error.response?.data || error.message)
      throw error
    }
  },

  // Get single signal by ID
  getSignalById: async (id) => {
    try {
      const response = await apiClient.get(`/signals/${id}`)
      return response.data
    } catch (error) {
      console.error('Error fetching signal:', error.response?.data || error.message)
      throw error
    }
  },

  // Get live status of a signal
  getSignalStatus: async (id) => {
    try {
      const response = await apiClient.get(`/signals/${id}/status`)
      return response.data
    } catch (error) {
      console.error('Error fetching signal status:', error.response?.data || error.message)
      throw error
    }
  },

  // Delete a signal
  deleteSignal: async (id) => {
    try {
      const response = await apiClient.delete(`/signals/${id}`)
      return response.data
    } catch (error) {
      console.error('Error deleting signal:', error.response?.data || error.message)
      throw error
    }
  },

  // Update signal (optional, for future features)
  updateSignal: async (id, updateData) => {
    try {
      const response = await apiClient.put(`/signals/${id}`, updateData)
      return response.data
    } catch (error) {
      console.error('Error updating signal:', error.response?.data || error.message)
      throw error
    }
  }
}

export default apiClient
