"use client";
import { Box, Button, Container, TextField, Typography, Link as MuiLink } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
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
      const response = await fetch("http://localhost:3001/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })

      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Registration failed");
      }
      router.push("/login");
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
          Create an account
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          Sign up to start your todos.
        </Typography>
        <Box sx={{ display: "flex", mt: 1, flexDirection: "column", gap: 2 }}>
          <TextField label="Email" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required fullWidth />
          <TextField label="Passwort" name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required fullWidth />
          {error && (
            <Typography color="error" variant="body2">{error}</Typography>
          )}
          <Button type="submit" variant="contained" disabled={submitting}> {submitting ? "Will be sent..." : "Register"} </Button>
          <Typography variant="body2" color="text.secondary">
            Already have an account? {" "}
            <MuiLink href="/login" underline="hover">Login</MuiLink>
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}  