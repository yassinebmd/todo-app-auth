"use client";
import { Box, Button, Container, TextField, Typography, Link as MuiLink } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const response = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Login fehlgeschlagen");
      }
      
      const data = await response.json();
      
      // Store token in localStorage
      if (data.token) {
        localStorage.setItem("token", data.token);
        router.push("/tasks");
      } else {
        throw new Error("No token received");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ display: "flex", alignItems: "center", minHeight: "100dvh" }}>
      <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%" }}>
        <Typography variant="h4" mb={1} fontWeight={600}>
          Welcome back
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          Sign in to manage your todos.
        </Typography>
        <Box display="flex" flexDirection="column" gap={2}>
          <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required fullWidth />
          <TextField label="Passwort" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required fullWidth />
          {error && (
            <Typography color="error" variant="body2">
              {error}
            </Typography>
          )}
          <Button type="submit" variant="contained" disabled={submitting}>
            {submitting ? "Will be sent..." : "Login"}
          </Button>
          <Typography variant="body2" color="text.secondary">
            Don't have an account yet?{" "}
            <MuiLink href="/register" underline="hover">
              Register
            </MuiLink>
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}