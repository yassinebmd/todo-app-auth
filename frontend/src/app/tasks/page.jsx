'use client';

import { Container, Typography, Box, TextField, IconButton, List, ListItem } from "@mui/material";
import { Add, Edit, Delete, CheckCircleOutline, RadioButtonUnchecked } from "@mui/icons-material";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ResponsiveAppBar from "@/components/NavBar";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [editText, setEditText] = useState("");
  const router = useRouter();

  const API_URL ="http://localhost:3001/api";

  // Check authentication and load tasks
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_URL}/tasks`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setTasks(data);
      }
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  const addTask = async () => {
    if (!newTaskTitle.trim()) return;

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title: newTaskTitle }),
      });

      if (response.ok) {
        setNewTaskTitle("");
        fetchTasks();
      }
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const toggleTask = async (task) => {
    try {
      const token = localStorage.getItem("token");
      await fetch(`${API_URL}/tasks/${task.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isDone: !task.isDone }),
      });
      fetchTasks();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const updateTask = async () => {
    if (!editText.trim()) {
      setEditingTask(null);
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await fetch(`${API_URL}/tasks/${editingTask.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title: editText }),
      });
      setEditingTask(null);
      fetchTasks();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const deleteTask = async (taskId) => {
    try {
      const token = localStorage.getItem("token");
      await fetch(`${API_URL}/tasks/${taskId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const startEditing = (task) => {
    setEditingTask(task);
    setEditText(task.title);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  return (<>
    <ResponsiveAppBar/>
    <Container maxWidth="sm" sx={{ mt: 4, p: 2 }}>
      <Typography variant="h4" align="center" gutterBottom>
        My Tasks
      </Typography>

      <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Add a new task..."
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          onKeyPress={handleKeyPress}
          size="small"
        />
        <IconButton onClick={addTask} color="primary">
          <Add />
        </IconButton>
      </Box>

      {/* Tasks list */}
      <List>
        {tasks.map((task) => (
          <ListItem
            key={task.id}
            sx={{
              border: "1px solid #ddd",
              borderRadius: 2,
              mb: 1,
              display: "flex",
              alignItems: "center",
              gap: 2,
              p: 2,
              bgcolor: task.isDone ? "#f5f5f5" : "white",
            }}
          >
            <IconButton onClick={() => toggleTask(task)} size="small">
              {task.isDone ? (
                <CheckCircleOutline color="success" />
              ) : (
                <RadioButtonUnchecked />
              )}
            </IconButton>

            <Box sx={{ flexGrow: 1 }}>
              {editingTask?.id === task.id ? (
                <TextField
                  fullWidth
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onBlur={updateTask}
                  onKeyPress={(e) => e.key === "Enter" && updateTask()}
                  autoFocus
                />
              ) : (
                <Typography
                  sx={{
                    textDecoration: task.isDone ? "line-through" : "none",
                    color: task.isDone ? "gray" : "inherit",
                  }}
                >
                  {task.title}
                </Typography>
              )}
            </Box>

            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton 
                size="small" 
                onClick={() => startEditing(task)}
                disabled={task.isDone}
              >
                <Edit />
              </IconButton>
              <IconButton 
                size="small" 
                onClick={() => deleteTask(task.id)}
                color="error"
              >
                <Delete />
              </IconButton>
            </Box>
          </ListItem>
        ))}
      </List>

      {tasks.length === 0 && (
        <Typography align="center" color="gray" sx={{ mt: 4 }}>
          No tasks yet.
        </Typography>
      )}
    </Container>
    </>
  );
}