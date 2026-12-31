# ⚡ EnergySaver – Smart Classroom Energy Monitoring Dashboard

## Project Overview

EnergySaver is a smart classroom energy monitoring dashboard that uses simulated IoT data to monitor electricity consumption and classroom occupancy.

It identifies electricity wastage in unoccupied classrooms, analyzes historical energy usage, predicts future consumption patterns, and provides AI-powered energy-saving recommendations.

## Objectives

- Monitor electricity consumption across six classrooms.
- Track classroom occupancy using simulated readings.
- Identify electricity wastage in empty classrooms.
- Analyze 21 days of historical electricity data.
- Predict next-day electricity consumption patterns.
- Generate AI-powered auto-off time suggestions.
- Estimate potential energy savings.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Chart.js
- React Markdown

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcryptjs

### Artificial Intelligence
- Google Gemini API

## Main Features

1. **Classroom Energy Monitoring** – Displays electricity consumption for six classrooms.
2. **Occupancy Monitoring** – Displays the simulated number of students in each classroom.
3. **Historical Energy Analysis** – Visualizes 21 days of electricity usage.
4. **Next-Day Prediction** – Estimates future electricity consumption based on historical patterns.
5. **AI Recommendations** – Uses Google Gemini to generate energy-saving suggestions.
6. **Electricity Waste Alerts** – Identifies high electricity usage in unoccupied classrooms.
7. **Auto-off Suggestions** – Recommends suitable equipment shutdown times.
8. **Energy Savings Calculation** – Estimates potential energy savings in kWh.
9. **User Authentication** – Provides signup, login, and JWT-protected dashboard APIs.
10. **Dashboard** – Presents classroom information, charts, alerts, and recommendations.

## System Architecture

```text
        React Frontend
              |
              v
       Express.js Backend
              |
       +------+------+
       |             |
       v             v
  MongoDB Atlas   Gemini API
       |             |
       v             v
  Classroom Data  AI Recommendations
       |             |
       +------+------+
              |
              v
       EnergySaver Dashboard
```

## Data Simulation

The application generates simulated electricity consumption and occupancy readings for six classrooms over 21 days, with hourly records.

The generated data is stored in MongoDB Atlas and used for dashboard visualization, historical analysis, prediction, waste detection, and energy-saving calculations.

**Note:** The current version uses simulated IoT readings and does not connect to physical sensors or automatically switch off electrical appliances.

## Energy Savings Calculation

Potential energy savings are estimated using:

Energy (kWh) = Power (W) × Time (hours) / 1000

The calculation uses simulated classroom power readings during unoccupied hours.

## Project Status

The core application features have been implemented, including:

- React dashboard
- Backend REST APIs
- MongoDB database integration
- User signup and login
- JWT authentication
- Historical energy charts
- Next-day consumption prediction
- Gemini AI recommendations
- Electricity waste alerts
- Auto-off time suggestions
- Estimated energy savings

Deployment and final submission testing are pending.

## Future Enhancements

- Real-time IoT sensor integration.
- Automatic appliance control using suitable hardware.
- Live occupancy monitoring.
- Improved electricity prediction models.
- Automated energy usage reports.
- Classroom-wise energy performance ranking.

## Developed By

Student Project – EnergySaver

**Domain:** IoT & Smart Systems


## Project Screenshots

### Login Page
![Login](./screenshot/login.png)

### Account Creation
![Account Creation](./screenshot/account-creation.png)

### Dashboard Overview
![Dashboard](./screenshot/dashboard.png)

### Classroom Power Consumption
![Energy Chart](./screenshot/energy-chart.png)

### 21 Days Energy History
![History Chart](./screenshot/history-chart.png)

### Tomorrow's Electricity Prediction
![Prediction Chart](./screenshot/prediction-chart.png)

### AI Recommendations
![AI Recommendations](./screenshot/ai-recommendations.png)

### AI Recommendations - Details
![AI Recommendations Details](./screenshot/ai-recommendations-details.png)

### Classroom Details
![Classroom Details](./screenshot/classroom-details.png)

###WASTE ALERT
![Waste Alerts](./screenshot/waste-alerts.png)

## Project Demo Video
Watch the EnergySaver project demonstration:

[Click here to watch the demo video](https://youtu.be/Gcb1LlTxEXI)### Classroom-wise Waste Alerts
