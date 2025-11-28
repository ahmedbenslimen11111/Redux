// src/components/TaskList.js
import React from "react";
import { List, Typography } from "@mui/material";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks }) {
  if (!tasks || tasks.length === 0) {
    return <Typography sx={{ mt: 2, textAlign: "center" }}>Aucune tâche</Typography>;
  }

  return (
    <List sx={{ mt: 1 }}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </List>
  );
}
