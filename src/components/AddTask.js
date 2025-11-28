// src/components/AddTask.js
import { useState } from "react";
import { TextField, IconButton, InputAdornment, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useAddTaskMutation } from "../store/tasksApi";

export default function AddTask() {
  const [text, setText] = useState("");
  const [addTask, { isLoading }] = useAddTaskMutation();

  const handleAdd = async () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    try {
      await addTask(trimmed).unwrap();
      setText("");
    } catch (e) {
      console.error("add failed", e);
    }
  };

  return (
    <Box sx={{ mt: 1 }}>
      <TextField
        fullWidth
        placeholder="Ajouter une tâche et appuyer sur Entrée"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter") handleAdd(); }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={handleAdd} edge="end" aria-label="add" disabled={isLoading}>
                <AddIcon />
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{ background: "rgba(255,255,255,0.8)", borderRadius: 1 }}
      />
    </Box>
  );
}
