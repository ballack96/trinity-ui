import React, { useState } from "react";
import { Paper, TextField, Button, Typography } from "@mui/material";

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Add your login logic here
    // For demonstration purposes, we're just checking for a non-empty username and password
    if (username && password) {
      onLogin(); // Call the onLogin prop to signal successful login
    }
  };

  return (
    <Paper
      elevation={3}
      style={{
        padding: "20px",
        width: "300px",
        margin: "auto",
        marginTop: "20vh",
      }}>
      <Typography variant="h6" align="center">
        Login
      </Typography>
      <form onSubmit={handleLogin}>
        <TextField
          label="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          fullWidth
          margin="normal"
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          style={{ marginTop: "10px" }}>
          Login
        </Button>
      </form>
    </Paper>
  );
};

export default Login;
