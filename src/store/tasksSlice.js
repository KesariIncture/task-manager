import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { storage } from "../utils/storage";

const STORAGE_KEY = "tasks";

// Async thunk for saving tasks
export const saveTasksAsync = createAsyncThunk(
  "tasks/saveAsync",
  async (tasks) => {
    await new Promise((resolve) => setTimeout(resolve, 100));
    storage.save(STORAGE_KEY, tasks);
    return tasks;
  }
);

// Migration function to ensure all tasks have categories field
const migrateTasks = (tasks) => {
  if (!Array.isArray(tasks)) return [];
  return tasks.map((task) => ({
    ...task,
    categories: task.categories || [],
  }));
};

const initialState = {
  tasks: migrateTasks(storage.load(STORAGE_KEY) || []),
  filter: "all",
  searchQuery: "",
  selectedCategory: "all",
  history: [],
  historyIndex: -1,
  loading: false,
  error: null,
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push(action.payload);
      state.history = [
        ...state.history.slice(0, state.historyIndex + 1),
        { type: "add", task: action.payload },
      ];
      state.historyIndex++;
      storage.save(STORAGE_KEY, state.tasks);
    },

    updateTask: (state, action) => {
      const index = state.tasks.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) {
        const oldTask = { ...state.tasks[index] };
        state.tasks[index] = action.payload;
        state.history = [
          ...state.history.slice(0, state.historyIndex + 1),
          { type: "update", oldTask, newTask: action.payload },
        ];
        state.historyIndex++;
        storage.save(STORAGE_KEY, state.tasks);
      }
    },

    deleteTask: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) {
        state.tasks = state.tasks.filter((t) => t.id !== action.payload);
        state.history = [
          ...state.history.slice(0, state.historyIndex + 1),
          { type: "delete", task },
        ];
        state.historyIndex++;
        storage.save(STORAGE_KEY, state.tasks);
      }
    },

    toggleTask: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) {
        task.completed = !task.completed;
        state.history = [
          ...state.history.slice(0, state.historyIndex + 1),
          { type: "toggle", taskId: action.payload },
        ];
        state.historyIndex++;
        storage.save(STORAGE_KEY, state.tasks);
      }
    },

    reorderTasks: (state, action) => {
      state.tasks = action.payload;
      storage.save(STORAGE_KEY, state.tasks);
    },

    setFilter: (state, action) => {
      state.filter = action.payload;
    },

    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },

    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },

    undo: (state) => {
      if (state.historyIndex >= 0) {
        const action = state.history[state.historyIndex];

        if (action.type === "add") {
          state.tasks = state.tasks.filter((t) => t.id !== action.task.id);
        } else if (action.type === "delete") {
          state.tasks.push(action.task);
        } else if (action.type === "update") {
          const index = state.tasks.findIndex(
            (t) => t.id === action.newTask.id
          );
          if (index !== -1) {
            state.tasks[index] = action.oldTask;
          }
        } else if (action.type === "toggle") {
          const task = state.tasks.find((t) => t.id === action.taskId);
          if (task) {
            task.completed = !task.completed;
          }
        }

        state.historyIndex--;
        storage.save(STORAGE_KEY, state.tasks);
      }
    },

    redo: (state) => {
      if (state.historyIndex < state.history.length - 1) {
        state.historyIndex++;
        const action = state.history[state.historyIndex];

        if (action.type === "add") {
          state.tasks.push(action.task);
        } else if (action.type === "delete") {
          state.tasks = state.tasks.filter((t) => t.id !== action.task.id);
        } else if (action.type === "update") {
          const index = state.tasks.findIndex(
            (t) => t.id === action.oldTask.id
          );
          if (index !== -1) {
            state.tasks[index] = action.newTask;
          }
        } else if (action.type === "toggle") {
          const task = state.tasks.find((t) => t.id === action.taskId);
          if (task) {
            task.completed = !task.completed;
          }
        }

        storage.save(STORAGE_KEY, state.tasks);
      }
    },

    importTasks: (state, action) => {
      state.tasks = action.payload;
      storage.save(STORAGE_KEY, state.tasks);
    },

    clearAllTasks: (state) => {
      state.tasks = [];
      state.history = [];
      state.historyIndex = -1;
      storage.save(STORAGE_KEY, []);
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(saveTasksAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(saveTasksAsync.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(saveTasksAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  toggleTask,
  reorderTasks,
  setFilter,
  setSearchQuery,
  setSelectedCategory,
  undo,
  redo,
  importTasks,
  clearAllTasks,
} = tasksSlice.actions;

export default tasksSlice.reducer;
