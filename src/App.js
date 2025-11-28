// src/App.js
import  { useState } from "react";
import { Container, Paper, Typography, Box, Button, ButtonGroup } from "@mui/material";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import { useGetTasksQuery, useClearCompletedMutation } from "./store/tasksApi";

function App() {
  const [filter, setFilter] = useState("all"); // all | active | completed
  const { data: tasks = [], isLoading, isFetching, error } = useGetTasksQuery();
  const [clearCompleted, { isLoading: clearing }] = useClearCompletedMutation();

  const filtered = tasks.filter((t) => {
    if (filter === "all") return true;
    if (filter === "active") return !t.completed;
    return t.completed;
  });

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Paper elevation={12} className="card-paper">
        <Typography variant="h4" component="h1" align="center" gutterBottom className="title">
          ✅ To-Do-redux
        </Typography>

        <AddTask />

        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 2 }}>
          <ButtonGroup variant="outlined" aria-label="outlined button group" className="filter-group">
            <Button onClick={() => setFilter("all")} variant={filter === "all" ? "contained" : "outlined"}>
              All
            </Button>
            <Button onClick={() => setFilter("active")} variant={filter === "active" ? "contained" : "outlined"}>
              Active
            </Button>
            <Button onClick={() => setFilter("completed")} variant={filter === "completed" ? "contained" : "outlined"}>
              Completed
            </Button>
          </ButtonGroup>

          <Button color="error" onClick={() => clearCompleted()} disabled={clearing}>
            Clear Completed
          </Button>
        </Box>

        <Box sx={{ mt: 2 }}>
          {isLoading || isFetching ? (
            <Typography align="center" sx={{ py: 3 }}>Chargement...</Typography>
          ) : error ? (
            <Typography color="error" align="center">Erreur de chargement</Typography>
          ) : (
            <TaskList tasks={filtered} />
          )}
        </Box>

        <Box sx={{ mt: 2, textAlign: "center" }}>
          <Typography variant="body2">
            {tasks.length} tâches • {tasks.filter((t) => t.completed).length} terminées
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}

export default App;
