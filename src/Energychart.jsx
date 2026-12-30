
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

function EnergyChart({ classrooms }) {
  const data = {
    labels: classrooms.map(room => room.classroom),
    datasets: [
      {
        label: 'Power Consumption (Watts)',
        data: classrooms.map(room => room.power),
        backgroundColor: '#4caf50',
        borderRadius: 6
      }
    ]
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true
      },
      title: {
        display: true,
        text: 'Classroom Power Consumption'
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

export default EnergyChart
