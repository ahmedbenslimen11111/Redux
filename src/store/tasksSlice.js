// src/store/tasksSlice.js
import { createSlice } from "@reduxjs/toolkit";

const tasksSlice = createSlice({
  name: "tasks",
  initialState: [
    // exemples initiaux (optionnel)
    { id: 1, text: "Apprendre Redux Toolkit", completed: false },
    { id: 2, text: "Construire une To-Do App", completed: true }
  ],
  reducers: {
    addTask: (state, action) => {
      state.push({
        id: Date.now(),
        text: action.payload,
        completed: false,
      });
    },
    deleteTask: (state, action) => {
      return state.filter((t) => t.id !== action.payload);
    },
    toggleTask: (state, action) => {
      const t = state.find((task) => task.id === action.payload);
      if (t) t.completed = !t.completed;
    },
    editTask: (state, action) => {
      const { id, text } = action.payload;
      const t = state.find((task) => task.id === id);
      if (t) t.text = text;
    },
    clearCompleted: (state, action) => {
      return state.filter((t) => !t.completed);
    }
  },
});

export const { addTask, deleteTask, toggleTask, editTask, clearCompleted } = tasksSlice.actions;
export default tasksSlice.reducer;
