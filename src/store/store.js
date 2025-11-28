// src/store/store.js
import { configureStore } from "@reduxjs/toolkit";
import { tasksApi } from "./tasksApi";

export const store = configureStore({
  reducer: {
    // RTK Query reducer
    [tasksApi.reducerPath]: tasksApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(tasksApi.middleware),
}
);
