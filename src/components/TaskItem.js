// src/components/TaskItem.js
import React, { useState } from "react";
import {
  ListItem,
  ListItemText,
  IconButton,
  Checkbox,
  TextField,
  Box,
  ListItemSecondaryAction
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import { useUpdateTaskMutation, useDeleteTaskMutation } from "../store/tasksApi";

export default function TaskItem({ task }) {
  const [updateTask, { isLoading: updating }] = useUpdateTaskMutation();
  const [deleteTask, { isLoading: deleting }] = useDeleteTaskMutation();

  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(task.text);

  const toggle = async () => {
    try {
      await updateTask({ id: task.id, completed: !task.completed }).unwrap();
    } catch (e) {
      console.error(e);
    }
  };

  const saveEdit = async () => {
    const trimmed = value.trim();
    if (trimmed === "") return;
    try {
      await updateTask({ id: task.id, text: trimmed }).unwrap();
      setEditing(false);
    } catch (e) {
      console.error(e);
    }
  };

  const doDelete = async () => {
    try {
      await deleteTask(task.id).unwrap();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <ListItem
      sx={{
        bgcolor: task.completed ? "rgba(0,0,0,0.03)" : "white",
        mb: 1,
        borderRadius: 1,
        transition: "transform .08s",
        "&:hover": { transform: "translateY(-2px)" }
      }}
    >
      <Checkbox checked={task.completed} onChange={toggle} />

      {!editing ? (
        <ListItemText
          primary={task.text}
          sx={{
            textDecoration: task.completed ? "line-through" : "none",
            color: task.completed ? "text.secondary" : "text.primary",
            wordBreak: "break-word"
          }}
        />
      ) : (
        <Box sx={{ flex: 1 }}>
          <TextField
            value={value}
            onChange={(e) => setValue(e.target.value)}
            size="small"
            fullWidth
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") { setEditing(false); setValue(task.text); }
            }}
          />
        </Box>
      )}

      <ListItemSecondaryAction>
        {!editing ? (
          <>
            <IconButton edge="end" onClick={() => setEditing(true)} aria-label="edit" size="large">
              <EditIcon />
            </IconButton>
            <IconButton edge="end" onClick={doDelete} aria-label="delete" size="large" disabled={deleting}>
              <DeleteIcon />
            </IconButton>
          </>
        ) : (
          <>
            <IconButton onClick={saveEdit} aria-label="save" size="large" disabled={updating}>
              <SaveIcon />
            </IconButton>
            <IconButton onClick={() => { setEditing(false); setValue(task.text); }} aria-label="cancel" size="large">
              <CloseIcon />
            </IconButton>
          </>
        )}
      </ListItemSecondaryAction>
    </ListItem>
  );
}
