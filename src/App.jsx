import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  useMediaQuery,
  useTheme,
  Fab,
  Paper,
  Button,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Undo as UndoIcon,
  Redo as RedoIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Dashboard as DashboardIcon,
  List as ListIcon,
  Add as AddIcon,
  DeleteSweep as DeleteSweepIcon,
} from "@mui/icons-material";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import {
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
} from "./store/tasksSlice";

import { SortableTaskItem } from "./components/SortableTaskItem";
import { TaskFormDialog } from "./components/TaskFormDialog";
import { StatsDashboard } from "./components/StatsDashboard";
import { FilterBar } from "./components/FilterBar";

function App() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const dispatch = useDispatch();

  const {
    tasks,
    filter,
    searchQuery,
    selectedCategory,
    historyIndex,
    history,
  } = useSelector((state) => state.tasks);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [view, setView] = useState("list");

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleSaveTask = (formData) => {
    try {
      if (editingTask) {
        dispatch(
          updateTask({
            ...formData,
            id: editingTask.id,
            completed: editingTask.completed,
          })
        );
        showSnackbar("Task updated successfully", "success");
      } else {
        dispatch(
          addTask({
            ...formData,
            id: Date.now().toString(),
            completed: false,
          })
        );
        showSnackbar("Task created successfully", "success");
      }
      setEditingTask(null);
    } catch (error) {
      showSnackbar("Error saving task", "error");
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setDialogOpen(true);
  };

  const handleDelete = (id) => {
    try {
      dispatch(deleteTask(id));
      showSnackbar("Task deleted successfully", "info");
    } catch (error) {
      showSnackbar("Error deleting task", "error");
    }
  };

  const handleToggle = (id) => {
    try {
      dispatch(toggleTask(id));
    } catch (error) {
      showSnackbar("Error updating task", "error");
    }
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    try {
      const oldIndex = filteredTasks.findIndex((t) => t.id === active.id);
      const newIndex = filteredTasks.findIndex((t) => t.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        const reorderedFiltered = arrayMove(filteredTasks, oldIndex, newIndex);
        const otherTasks = tasks.filter(
          (t) => !filteredTasks.find((ft) => ft.id === t.id)
        );
        dispatch(reorderTasks([...reorderedFiltered, ...otherTasks]));
      }
    } catch (error) {
      showSnackbar("Error reordering tasks", "error");
    }
  };

  const handleExport = () => {
    try {
      const dataStr = JSON.stringify(tasks, null, 2);
      const dataUri =
        "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
      const exportFileDefaultName = `tasks_export_${
        new Date().toISOString().split("T")[0]
      }.json`;

      const linkElement = document.createElement("a");
      linkElement.setAttribute("href", dataUri);
      linkElement.setAttribute("download", exportFileDefaultName);
      linkElement.click();

      showSnackbar("Tasks exported successfully", "success");
    } catch (error) {
      showSnackbar("Error exporting tasks", "error");
    }
  };

  const handleImport = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const importedTasks = JSON.parse(e.target.result);

        if (!Array.isArray(importedTasks)) {
          throw new Error("Invalid file format");
        }

        dispatch(importTasks(importedTasks));
        showSnackbar(
          `Successfully imported ${importedTasks.length} tasks`,
          "success"
        );
      } catch (error) {
        showSnackbar(
          "Error importing tasks. Please check the file format.",
          "error"
        );
      }
    };

    reader.onerror = () => {
      showSnackbar("Error reading file", "error");
    };

    reader.readAsText(file);
    event.target.value = "";
  };

  const handleClearAll = () => {
    if (
      window.confirm(
        "Are you sure you want to delete all tasks? This action cannot be undone."
      )
    ) {
      dispatch(clearAllTasks());
      showSnackbar("All tasks cleared", "info");
    }
  };

  // Get all unique categories
  const allCategories = [...new Set(tasks.flatMap((t) => t.categories || []))];

  // Filter tasks based on current filters
  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "completed" ? task.completed : !task.completed);

    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      false;

    const matchesCategory =
      selectedCategory === "all" ||
      task.categories?.includes(selectedCategory) ||
      false;

    return matchesFilter && matchesSearch && matchesCategory;
  });

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* App Bar */}
      <AppBar position="sticky" elevation={1}>
        <Toolbar>
          {isMobile && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={() => setDrawerOpen(true)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}

          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, fontWeight: 600 }}
          >
            📋 Task Tracker Pro
          </Typography>

          <Tooltip title="Undo">
            <span>
              <IconButton
                color="inherit"
                onClick={() => dispatch(undo())}
                disabled={historyIndex < 0}
              >
                <UndoIcon />
              </IconButton>
            </span>
          </Tooltip>

          <Tooltip title="Redo">
            <span>
              <IconButton
                color="inherit"
                onClick={() => dispatch(redo())}
                disabled={historyIndex >= history.length - 1}
              >
                <RedoIcon />
              </IconButton>
            </span>
          </Tooltip>

          <Tooltip title="Export tasks">
            <IconButton color="inherit" onClick={handleExport}>
              <DownloadIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Import tasks">
            <IconButton color="inherit" component="label">
              <UploadIcon />
              <input
                type="file"
                hidden
                accept=".json"
                onChange={handleImport}
              />
            </IconButton>
          </Tooltip>

          {!isMobile && tasks.length > 0 && (
            <Tooltip title="Clear all tasks">
              <IconButton color="inherit" onClick={handleClearAll}>
                <DeleteSweepIcon />
              </IconButton>
            </Tooltip>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 250 }} role="presentation">
          <List>
            <ListItemButton
              selected={view === "list"}
              onClick={() => {
                setView("list");
                setDrawerOpen(false);
              }}
            >
              <ListItemIcon>
                <ListIcon />
              </ListItemIcon>
              <ListItemText primary="Task List" />
            </ListItemButton>

            <ListItemButton
              selected={view === "dashboard"}
              onClick={() => {
                setView("dashboard");
                setDrawerOpen(false);
              }}
            >
              <ListItemIcon>
                <DashboardIcon />
              </ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItemButton>
          </List>

          {tasks.length > 0 && (
            <>
              <Divider />
              <List>
                <ListItemButton
                  onClick={() => {
                    handleClearAll();
                    setDrawerOpen(false);
                  }}
                >
                  <ListItemIcon>
                    <DeleteSweepIcon />
                  </ListItemIcon>
                  <ListItemText primary="Clear All" />
                </ListItemButton>
              </List>
            </>
          )}
        </Box>
      </Drawer>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, flex: 1 }}>
        {/* View Toggle (Desktop) */}
        {!isMobile && (
          <Box sx={{ mb: 3, display: "flex", gap: 2 }}>
            <Button
              variant={view === "list" ? "contained" : "outlined"}
              startIcon={<ListIcon />}
              onClick={() => setView("list")}
              size="large"
            >
              Task List
            </Button>
            <Button
              variant={view === "dashboard" ? "contained" : "outlined"}
              startIcon={<DashboardIcon />}
              onClick={() => setView("dashboard")}
              size="large"
            >
              Dashboard
            </Button>
          </Box>
        )}

        {/* Dashboard View */}
        {view === "dashboard" ? (
          <StatsDashboard tasks={tasks} />
        ) : (
          <>
            {/* Filter Bar */}
            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={(value) => dispatch(setSearchQuery(value))}
              filter={filter}
              onFilterChange={(value) => dispatch(setFilter(value))}
              selectedCategory={selectedCategory}
              onCategoryChange={(value) => dispatch(setSelectedCategory(value))}
              categories={allCategories}
              onAddTask={() => {
                setEditingTask(null);
                setDialogOpen(true);
              }}
            />

            {/* Task List */}
            {filteredTasks.length === 0 ? (
              <Paper sx={{ p: 6, textAlign: "center" }}>
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  {tasks.length === 0
                    ? "🎯 No tasks yet!"
                    : "🔍 No tasks found"}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  {tasks.length === 0
                    ? "Create your first task to get started on your productivity journey"
                    : "Try adjusting your filters or search query"}
                </Typography>
                {tasks.length === 0 && (
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => {
                      setEditingTask(null);
                      setDialogOpen(true);
                    }}
                    sx={{ mt: 3 }}
                  >
                    Create First Task
                  </Button>
                )}
              </Paper>
            ) : (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={filteredTasks.map((t) => t.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {filteredTasks.map((task) => (
                    <SortableTaskItem
                      key={task.id}
                      task={task}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                      onToggle={handleToggle}
                    />
                  ))}
                </SortableContext>
              </DndContext>
            )}
          </>
        )}
      </Container>

      {/* Floating Action Button (Mobile) */}
      {isMobile && view === "list" && (
        <Fab
          color="primary"
          sx={{
            position: "fixed",
            bottom: 16,
            right: 16,
            boxShadow: 3,
          }}
          onClick={() => {
            setEditingTask(null);
            setDialogOpen(true);
          }}
        >
          <AddIcon />
        </Fab>
      )}

      {/* Task Form Dialog */}
      <TaskFormDialog
        open={dialogOpen}
        onClose={() => {
          setDialogOpen(false);
          setEditingTask(null);
        }}
        task={editingTask}
        onSave={handleSaveTask}
      />

      {/* Snackbar Notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default App;
