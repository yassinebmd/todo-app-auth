"use client";

import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import { Button } from "@mui/material";
import { Logout } from "@mui/icons-material";

export default function ResponsiveAppBar() {
  const router = useRouter();
  const pathname = usePathname();
  const [anchorElUser, setAnchorElUser] = useState(null);

  const handleCloseUserMenu = () => setAnchorElUser(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
    handleCloseUserMenu();
  };

  const handleTasksPage = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    } else {
      router.push("/tasks");
    }
  };

  // Check if current page is tasks page
  const isTasksPage = pathname === "/tasks";

  return (
    <AppBar position="static">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          {/* Logo */}
          <Button
            onClick={() => router.push("/")}
            sx={{ color: "white", textTransform: "none" }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Typography
                variant="h6"
                noWrap
                component="div"
                sx={{
                  fontFamily: "monospace",
                  fontWeight: 700,
                  letterSpacing: ".3rem",
                  color: "inherit",
                  textDecoration: "none",
                }}
              >
                My Todo-List
              </Typography>
            </Box>
          </Button>

          {/* User Menu */}
          <Box
            sx={{
              display: "flex",
              flexGrow: 1,
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Button color="inherit" onClick={handleTasksPage}>
              Tasks
            </Button>

            {isTasksPage && (
              <Button 
                color="inherit" 
                onClick={handleLogout}
                startIcon={<Logout />}
                sx={{
                  border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: 2,
                  px: 2
                }}
              >
                Logout
              </Button>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}