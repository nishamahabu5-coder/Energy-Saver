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

function PredictionChart() {

  const [prediction, setPrediction] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/api/prediction')
      .then(response => response.json())
      .then(result => setPrediction(result.data))
      .catch(error => console.log(error))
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
        text: "Tomorrow's Electricity Prediction"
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

export default PredictionChart