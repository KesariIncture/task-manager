import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Chip,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Add as AddIcon } from "@mui/icons-material";

export const TaskFormDialog = ({ open, onClose, task, onSave }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
    categories: [],
  });
  const [categoryInput, setCategoryInput] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || "",
        description: task.description || "",
        priority: task.priority || "medium",
        categories: task.categories || [],
      });
    } else {
      setFormData({
        title: "",
        description: "",
        priority: "medium",
        categories: [],
      });
    }
    setErrors({});
    setCategoryInput("");
  }, [task, open]);

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSave(formData);
      onClose();
    }
  };

  const addCategory = () => {
    const trimmedCategory = categoryInput.trim();
    if (trimmedCategory && !formData.categories.includes(trimmedCategory)) {
      setFormData({
        ...formData,
        categories: [...formData.categories, trimmedCategory],
      });
      setCategoryInput("");
    }
  };

  const removeCategory = (categoryToRemove) => {
    setFormData({
      ...formData,
      categories: formData.categories.filter((cat) => cat !== categoryToRemove),
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (categoryInput.trim()) {
        addCategory();
      }
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle>{task ? "Edit Task" : "Create New Task"}</DialogTitle>

      <DialogContent>
        <Box sx={{ pt: 2, display: "flex", flexDirection: "column", gap: 2.5 }}>
          <TextField
            label="Task Title"
            fullWidth
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            error={!!errors.title}
            helperText={errors.title}
            required
            autoFocus
            placeholder="Enter task title..."
          />

          <TextField
            label="Description"
            fullWidth
            multiline
            rows={3}
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            placeholder="Add task description..."
          />

          <FormControl fullWidth>
            <InputLabel>Priority</InputLabel>
            <Select
              value={formData.priority}
              label="Priority"
              onChange={(e) =>
                setFormData({ ...formData, priority: e.target.value })
              }
            >
              <MenuItem value="low">
                <Box display="flex" alignItems="center" gap={1}>
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      backgroundColor: "#4caf50",
                    }}
                  />
                  Low Priority
                </Box>
              </MenuItem>
              <MenuItem value="medium">
                <Box display="flex" alignItems="center" gap={1}>
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      backgroundColor: "#ff9800",
                    }}
                  />
                  Medium Priority
                </Box>
              </MenuItem>
              <MenuItem value="high">
                <Box display="flex" alignItems="center" gap={1}>
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      backgroundColor: "#f44336",
                    }}
                  />
                  High Priority
                </Box>
              </MenuItem>
            </Select>
          </FormControl>

          <Box>
            <TextField
              label="Add Category"
              fullWidth
              value={categoryInput}
              onChange={(e) => setCategoryInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type and press Enter to add..."
              slotProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={addCategory}
                      disabled={!categoryInput.trim()}
                      size="small"
                      color="primary"
                    >
                      <AddIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {formData.categories.length > 0 && (
              <Box mt={1.5} display="flex" gap={1} flexWrap="wrap">
                {formData.categories.map((cat, idx) => (
                  <Chip
                    key={idx}
                    label={cat}
                    onDelete={() => removeCategory(cat)}
                    color="primary"
                    variant="outlined"
                  />
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!formData.title.trim()}
        >
          {task ? "Update Task" : "Create Task"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
