
import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'

const API_URL = import.meta.env.VITE_API_URL

function AIRecommendations() {
  const [recommendations, setRecommendations] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch(`${API_URL}/api/recommendations`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch recommendations')
        }
        return response.json()
      })
      .then(result => {
        setRecommendations(result.data)
        setLoading(false)
      })
      .catch(error => {
        setError(error.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <p>Generating AI recommendations...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  return (
    <div className="ai-recommendations">
      <h2>Gemini AI Recommendations</h2>

      <div className="ai-content">
        <ReactMarkdown>
          {recommendations}
        </ReactMarkdown>
      </div>
    </div>
  )
}

export default AIRecommendations
