
import { useEffect, useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const API_URL = import.meta.env.VITE_API_URL

function PredictionChart() {
  const [prediction, setPrediction] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch(`${API_URL}/api/prediction`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Unable to fetch prediction')
        }
        return response.json()
      })
      .then(result => {
        setPrediction(result.data)
      })
      .catch(error => {
        setError(error.message)
      })
  }, [])

  const data = {
    labels: prediction.map(item => `${item._id}:00`),
    datasets: [
      {
        label: 'Predicted Power (Watts)',
        data: prediction.map(item => item.predictedPower),
        backgroundColor: '#2196f3',
        borderRadius: 6
      }
    ]
  }

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "Tomorrow's Electricity Prediction",
        color: '#111827',
        font: {
          size: 20,
          weight: 'bold'
        }
      },
      legend: {
        display: true,
        labels: {
          color: '#111827',
          font: {
            size: 15,
            weight: 'bold'
          }
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: '#111827',
          font: {
            size: 14,
            weight: 'bold'
          }
        }
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Power (Watts)',
          color: '#111827',
          font: {
            size: 16,
            weight: 'bold'
          }
        },
        ticks: {
          color: '#111827',
          font: {
            size: 14,
            weight: 'bold'
          }
        }
      }
    }
  }

  if (error) {
    return <p>Error: {error}</p>
  }

  return (
    <div className="chart-section">
      <Bar data={data} options={options} />
    </div>
  )
}

export default PredictionChart
