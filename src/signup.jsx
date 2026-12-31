
import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_URL}/api/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();

      setMessage(data.message);

    } catch (error) {
      setMessage('Unable to connect to server.');
    }
  };

  return (
    <div className="auth-card">
      <h2>⚡ EnergySaver</h2>
      <h3>Create Your Account</h3>
      <p>Join EnergySaver Dashboard</p>

      <form onSubmit={handleSignup}>
        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Minimum 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
        />

        <button type="submit">Create Account</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default Signup;
