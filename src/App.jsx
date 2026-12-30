
import { useEffect, useState } from 'react'
import './App.css'
import EnergyChart from './Energychart.jsx'
import HistoryChart from './historychart.jsx'
import PredictionChart from './predictionchart.jsx'
import AIRecommendations from './AIRecommendations.jsx'

function App() {
  const [classrooms, setClassrooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [wasteAlerts, setWasteAlerts] = useState([])

  // Fetch Classroom Data
  useEffect(() => {
    fetch('http://localhost:5000/api/readings')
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
  }, [])

  // Fetch Waste Alerts
  useEffect(() => {
    fetch('http://localhost:5000/api/waste-alerts')
      .then(response => {
        if (!response.ok) {
          throw new Error('Unable to fetch waste alerts')
        }
        return response.json()
      })
      .then(result => {
        setWasteAlerts(result.data)
      })
      .catch(error => {
        console.error(error.message)
      })
  }, [])

  // Total Power
  const totalPower = classrooms.reduce(
    (total, room) => total + room.power, 0
  )

  // Total Students
  const totalStudents = classrooms.reduce(
    (total, room) => total + room.students, 0
  )

  // Group Waste Alerts by Classroom
  const groupedWasteAlerts = Object.values(
    wasteAlerts.reduce((groups, room) => {
      if (!groups[room.classroom]) {
        groups[room.classroom] = {
          classroom: room.classroom,
          count: 0,
          totalPower: 0,
          maxPower: 0
        }
      }

      groups[room.classroom].count += 1
      groups[room.classroom].totalPower += room.power
      groups[room.classroom].maxPower = Math.max(
        groups[room.classroom].maxPower,
        room.power
      )

      return groups
    }, {})
  )

  if (loading) {
    return <h2>Loading classroom data...</h2>
  }

  if (error) {
    return <h2>Error: {error}</h2>
  }

  return (
    <div className="app">

      <header className="header">
        <div>
          <h1>⚡ EnergySaver</h1>
          <p>Smart Classroom Energy Management</p>
        </div>
        <span className="live">● LIVE MONITORING</span>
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

      {/* Classroom-wise Waste Summary */}
      <div className="waste-section">

        <h2>⚠️ Classroom-wise Waste Summary</h2>

        {groupedWasteAlerts.length === 0 ? (
          <p>No electricity wastage detected.</p>
        ) : (
          <div className="waste-summary-grid">
            {groupedWasteAlerts.map(room => (
              <div
                className="waste-alert-card"
                key={room.classroom}
              >
                <h3>⚠️ {room.classroom}</h3>

                <p>
                  Total Waste Alerts: <strong>{room.count}</strong>
                </p>

                <p>
                  Average Power Usage:{' '}
                  <strong>
                    {(room.totalPower / room.count).toFixed(1)} W
                  </strong>
                </p>

                <p>
                  Highest Power Usage:{' '}
                  <strong>{room.maxPower} W</strong>
                </p>
              </div>
            ))}
          </div>
        )}

      </div>

      <footer>
        EnergySaver | Smart Energy Monitoring System
      </footer>

    </div>
  )
}

export default App
