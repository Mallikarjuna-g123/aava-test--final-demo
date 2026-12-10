import React, { useState } from "react";
import "../styles/Login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  function handleLogin(event) {
    event.preventDefault();

    if (!username.trim() || !password) {
      setError("Username and password are required");
      return;
    }

    if (username === "admin@example.com" && password === "Admin@123") {
      setError("");
      setLoggedIn(true);
    } else {
      setError("Invalid username or password");
    }
  }

  if (loggedIn) {
    return (
      <main className="dashboard" data-testid="dashboard">
        <h1>Welcome to Dashboard</h1>
        <p>Login successful</p>
      </main>
    );
  }

  return (
    <main className="login-container">
      <form onSubmit={handleLogin} noValidate>
        <h1>Login</h1>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="email"
          placeholder="Enter username"
          aria-label="Username"
          data-testid="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="Enter password"
          aria-label="Password"
          data-testid="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <button type="submit">Login</button>
        {error && <p role="alert" data-testid="error-message">{error}</p>}
      </form>
    </main>
  );
}
