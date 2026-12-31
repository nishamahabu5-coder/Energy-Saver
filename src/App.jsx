
import { useEffect, useState } from 'react'
import './App.css'
import EnergyChart from './Energychart.jsx'
import HistoryChart from './historychart.jsx'
import PredictionChart from './predictionchart.jsx'
import AIRecommendations from './AIRecommendations.jsx'
import Login from './login.jsx'
import Signup from './signup.jsx'

const API_URL = import.meta.env.VITE_API_URL

function App() {
  const [page, setPage] = useState(
    localStorage.getItem('token') ? 'dashboard' : 'login'
  )

  const [classrooms, setClassrooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [wasteAlerts, setWasteAlerts] = useState([])
  const [totalSavings, setTotalSavings] = useState(0)

  const token = localStorage.getItem('token')

  // Fetch Classroom Data
  useEffect(() => {
    if (page !== 'dashboard') return

    setLoading(true)
    setError('')

    fetch(`${API_URL}/api/readings`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Unable to fetch classroom data')
        }
        return response.json()
      })
      .then(result => {
        setClassrooms(result.data)
        setLoading(false)
      })
      .catch(error => {
        setError(error.message)
        setLoading(false)
      })
  }, [page, token])

  // Fetch Estimated Energy Savings
  useEffect(() => {
    if (page !== 'dashboard') return

    fetch(`${API_URL}/api/energy-savings`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Unable to fetch energy savings')
        }
        return response.json()
      })
      .then(result => {
        setTotalSavings(result.totalSavings)
      })
      .catch(error => {
        console.error(error.message)
      })
  }, [page, token])

  // Fetch Waste Alerts
  useEffect(() => {
    if (page !== 'dashboard') return

    fetch(`${API_URL}/api/waste-alerts`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Unable to fetch waste alerts')
        }
        return response.json()
      })
      .then(result => {
        setWasteAlerts(result.data || [])
      })
      .catch(error => {
        console.error(error.message)
      })
  }, [page, token])

  // Total Power
  const totalPower = classrooms.reduce(
    (total, room) => total + room.power, 0
  )

  // Total Students
  const totalStudents = classrooms.reduce(
    (total, room) => total + room.students, 0
  )

  // Group Waste Alerts
  const groupedWasteAlerts = Array.from({ length: 6 }, (_, index) => {
    const classroomName = `Classroom ${index + 1}`

    const alerts = wasteAlerts.filter(
      room => room.classroom === classroomName
    )

    const totalWastePower = alerts.reduce(
      (total, room) => total + room.power, 0
    )

    const maxPower = alerts.reduce(
      (max, room) => Math.max(max, room.power), 0
    )

    const averagePower = alerts.length > 0
      ? totalWastePower / alerts.length
      : 0

    return {
      classroom: classroomName,
      count: alerts.length,
      averagePower,
      maxPower
    }
  })

  // Login Page
  if (page === 'login') {
    return (
      <div>
        <Login />
        <button onClick={() => setPage('signup')}>
          Create Account
        </button>
      </div>
    )
  }

  // Signup Page
  if (page === 'signup') {
    return (
      <div>
        <Signup />
        <button onClick={() => setPage('login')}>
          Back to Login
        </button>
      </div>
    )
  }

  if (loading && page === 'dashboard') {
    return <h2>Loading classroom data...</h2>
  }

  if (error) {
    return <h2>Error: {error}</h2>
  }

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token')
    setPage('login')
  }

  return (
    <div className="app">

      <header className="header">
        <div>
          <h1>⚡ EnergySaver</h1>
          <p>Smart Classroom Energy Management</p>
        </div>

        <span className="live">● LIVE MONITORING</span>

        <button onClick={handleLogout}>
          Logout
        </button>
      </header>

      <h2 className="section-title">
        Electricity Consumption Chart
      </h2>

      <EnergyChart classrooms={classrooms} />

      <h2 className="section-title">
        21 Days Energy History
      </h2>

      <HistoryChart />

      <h2 className="section-title">
        Tomorrow's Electricity Prediction
      </h2>

      <PredictionChart />

      <AIRecommendations />

      <h2 className="page-title">Classroom Dashboard</h2>

      <p className="subtitle">
        Monitor electricity consumption and classroom occupancy.
      </p>

      <div className="summary">

        <div className="summary-card">
          <span>Total Power Usage</span>
          <h2>{totalPower} W</h2>
        </div>

        <div className="summary-card">
          <span>Total Students</span>
          <h2>{totalStudents}</h2>
        </div>

        <div className="summary-card">
          <span>Total Classrooms</span>
          <h2>{classrooms.length}</h2>
        </div>

        <div className="summary-card">
          <span>Estimated Energy Savings</span>
          <h2>{totalSavings} kWh</h2>
        </div>

        <div className="summary-card warning">
          <span>Waste Alerts</span>
          <h2>{wasteAlerts.length}</h2>
        </div>

      </div>

      <h2 className="section-title">Classroom Details</h2>

      <div className="rooms">

        {classrooms.map(room => {
          const isWaste =
            room.students === 0 && room.power > 180

          return (
            <div className="room-card" key={room._id}>

              <div className="room-heading">
                <h3>{room.classroom}</h3>

                <span className={isWaste ? 'status waste' : 'status normal'}>
                  {isWaste ? 'WASTE ALERT' : 'NORMAL'}
                </span>
              </div>

              <div className="room-info">
                <span>⚡ Power Consumption</span>
                <strong>{room.power} W</strong>
              </div>

              <div className="room-info">
                <span>👥 Occupancy</span>
                <strong>{room.students} Students</strong>
              </div>

              {isWaste && (
                <div className="alert">
                  ⚠️ Power is being used when nobody is inside!
                </div>
              )}

            </div>
          )
        })}

      </div>

      <div className="waste-section">

        <h2>⚠️ Classroom-wise Waste Summary</h2>

        <div className="waste-summary-grid">

          {groupedWasteAlerts.map(room => (
            <div
              className="waste-alert-card"
              key={room.classroom}
            >

              <h3>
                ⚠️ {room.classroom}
              </h3>

              <p>
                Total Waste Alerts:
                <strong> {room.count}</strong>
              </p>

              <p>
                Average Power Usage:
                <strong> {room.averagePower.toFixed(1)} W</strong>
              </p>

              <p>
                Highest Power Usage:
                <strong> {room.maxPower} W</strong>
              </p>

            </div>
          ))}

        </div>

      </div>

      <footer>
        EnergySaver | Smart Energy Monitoring System
      </footer>

    </div>
  )
}

export default App
