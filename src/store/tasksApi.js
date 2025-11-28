// src/store/tasksApi.js
import { createApi } from "@reduxjs/toolkit/query/react";

/**
 * Custom baseQuery that simulates a REST API on localStorage.
 * Supported operations:
 *  - GET /tasks
 *  - POST /tasks        => { text }
 *  - PUT /tasks/:id     => { id, text, completed }
 *  - DELETE /tasks/:id
 *  - DELETE /tasks?clearCompleted=true  => clears completed tasks
 *
 * Each request is an object: { url, method, body }
 */
const TASKS_KEY = "rtk_tasks_v1";

const readTasks = () => {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    if (!raw) {
      const initial = [
        { id: 1, text: "Apprendre Redux Toolkit + RTK Query", completed: false },
        { id: 2, text: "Construire cette To-Do App", completed: true },
      ];
      localStorage.setItem(TASKS_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error("readTasks error", e);
    return [];
  }
};

const writeTasks = (tasks) => {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

const customBaseQuery = async ({ url, method = "GET", body }) => {
  // small artificial delay to simulate network
  await delay(200);

  try {
    const tasks = readTasks();

    // GET /tasks
    if (method === "GET" && url === "/tasks") {
      return { data: tasks };
    }

    // POST /tasks
    if (method === "POST" && url === "/tasks") {
      const newTask = {
        id: Date.now(),
        text: (body && body.text) || "Nouvelle tâche",
        completed: false,
      };
      const next = [...tasks, newTask];
      writeTasks(next);
      return { data: newTask };
    }

    // PUT /tasks/:id
    if (method === "PUT" && url.startsWith("/tasks/")) {
      const id = Number(url.split("/")[2]);
      const next = tasks.map((t) => (t.id === id ? { ...t, ...body } : t));
      writeTasks(next);
      const updated = next.find((t) => t.id === id);
      return { data: updated };
    }

    // DELETE /tasks/:id
    if (method === "DELETE" && url.startsWith("/tasks/")) {
      // special: /tasks?clearCompleted=true
      if (url.includes("?clearCompleted=true")) {
        const filtered = tasks.filter((t) => !t.completed);
        writeTasks(filtered);
        return { data: filtered };
      }

      const id = Number(url.split("/")[2]);
      const next = tasks.filter((t) => t.id !== id);
      writeTasks(next);
      return { data: { id } };
    }

    return { error: { status: 404, data: "Not found" } };
  } catch (error) {
    return { error: { status: 500, data: error.message } };
  }
};

export const tasksApi = createApi({
  reducerPath: "tasksApi",
  baseQuery: customBaseQuery,
  tagTypes: ["Tasks"],
  endpoints: (builder) => ({
    getTasks: builder.query({
      query: () => ({ url: "/tasks", method: "GET" }),
      providesTags: ["Tasks"],
    }),
    addTask: builder.mutation({
      query: (text) => ({ url: "/tasks", method: "POST", body: { text } }),
      invalidatesTags: ["Tasks"],
    }),
    updateTask: builder.mutation({
      query: ({ id, ...patch }) => ({ url: `/tasks/${id}`, method: "PUT", body: patch }),
      invalidatesTags: ["Tasks"],
    }),
    deleteTask: builder.mutation({
      query: (id) => ({ url: `/tasks/${id}`, method: "DELETE" }),
      invalidatesTags: ["Tasks"],
    }),
    clearCompleted: builder.mutation({
      query: () => ({ url: `/tasks?clearCompleted=true`, method: "DELETE" }),
      invalidatesTags: ["Tasks"],
    }),
  }),
});

export const {
  useGetTasksQuery,
  useAddTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
  useClearCompletedMutation,
} = tasksApi;
