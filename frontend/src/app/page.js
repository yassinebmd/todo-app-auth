"use client";
import ResponsiveAppBar from "@/components/NavBar";
import { Box, Button, Container, Typography } from "@mui/material";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
  return (
    <>
      <ResponsiveAppBar />
      <Container maxWidth="md" sx={{ display: "flex", alignItems: "center", minHeight: "calc(100dvh - 64px)" }}>
        <Box sx={{ textAlign: "center", width: "100%" }}>
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Your to-do app
          </Typography>
          <Typography variant="body1" color="text.secondary" mb={3}>
            Manage tasks quickly and easily register or log in.
          </Typography>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
            <Button variant="contained" onClick={() => router.push("/login")}>Login</Button>
            <Button variant="outlined" onClick={() => router.push("/register")}>Register</Button>
          </Box>
        </Box>
      </Container>
    </>
  );
}
