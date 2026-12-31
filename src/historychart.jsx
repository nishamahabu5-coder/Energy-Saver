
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

function HistoryChart() {
  const [history, setHistory] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch(`${API_URL}/api/history`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Unable to fetch history')
        }
        return response.json()
      })
      .then(result => {
        setHistory(result.data)
      })
      .catch(error => {
        setError(error.message)
      })
  }, [])

  const data = {
    labels: history.map(item => `Day ${item._id}`),
    datasets: [
      {
        label: 'Average Power (Watts)',
        data: history.map(item => item.averagePower),
        backgroundColor: '#4caf50'
      }
    ]
  }

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: '21 Days Energy Consumption',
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

export default HistoryChart
