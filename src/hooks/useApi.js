import { useState, useCallback } from 'react'
import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const useApi = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const makeRequest = useCallback(async (config) => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await api(config)
      return response.data
    } catch (err) {
      const errorMessage = err.response?.data?.detail || err.message || 'An error occurred'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }, [])

  const getProjects = useCallback(async () => {
    return makeRequest({
      method: 'GET',
      url: '/projects'
    })
  }, [makeRequest])

  const getProject = useCallback(async (projectId) => {
    return makeRequest({
      method: 'GET',
      url: `/projects/${projectId}`
    })
  }, [makeRequest])

  const predictProject = useCallback(async (projectData) => {
    return makeRequest({
      method: 'POST',
      url: '/predict',
      data: projectData
    })
  }, [makeRequest])

  const runWhatIfAnalysis = useCallback(async (scenarioData) => {
    return makeRequest({
      method: 'POST',
      url: '/what-if',
      data: scenarioData
    })
  }, [makeRequest])

  const getHealth = useCallback(async () => {
    return makeRequest({
      method: 'GET',
      url: '/health'
    })
  }, [makeRequest])

  return {
    loading,
    error,
    getProjects,
    getProject,
    predictProject,
    runWhatIfAnalysis,
    getHealth,
    makeRequest
  }
}

export default useApi
