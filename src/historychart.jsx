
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

function HistoryChart() {
  const [history, setHistory] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/api/history')
      .then(response => {
        if (!response.ok) {
          throw new Error('Unable to fetch history')
        }
        return response.json()
      })
      .then(result => {
        setHistory(result.data)
      })
      .catch(error => console.log(error))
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
        text: '21 Days Energy Consumption'
      },
      legend: {
        display: true
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Power (Watts)'
        }
      }
    }
  }

  return (
    <div className="chart-section">
      <Bar data={data} options={options} />
    </div>
  )
}

export default HistoryChart
