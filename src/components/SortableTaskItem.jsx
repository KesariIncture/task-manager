import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Card,
  CardContent,
  CardActions,
  Box,
  Typography,
  Chip,
  IconButton,
  Tooltip,
} from "@mui/material";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  CheckCircle as CheckCircleIcon,
  RadioButtonUnchecked as RadioButtonUncheckedIcon,
  DragIndicator as DragIcon,
} from "@mui/icons-material";

const priorityConfig = {
  low: { color: "#4caf50", label: "Low" },
  medium: { color: "#ff9800", label: "Medium" },
  high: { color: "#f44336", label: "High" },
};

export const SortableTaskItem = ({ task, onEdit, onDelete, onToggle }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const priorityData = priorityConfig[task.priority] || priorityConfig.medium;

  return (
    <Card
      ref={setNodeRef}
      style={style}
      sx={{
        mb: 2,
        borderLeft: `4px solid ${priorityData.color}`,
        opacity: task.completed ? 0.7 : 1,
        transition: "all 0.3s ease",
      }}
    >
      <CardContent>
        <Box display="flex" alignItems="flex-start" gap={2}>
          <Box
            {...attributes}
            {...listeners}
            sx={{
              cursor: "grab",
              mt: 0.5,
              "&:active": {
                cursor: "grabbing",
              },
            }}
          >
            <DragIcon color="action" />
          </Box>

          <Box flex={1}>
            <Box
              display="flex"
              alignItems="center"
              gap={1}
              mb={1}
              flexWrap="wrap"
            >
              <Typography
                variant="h6"
                sx={{
                  textDecoration: task.completed ? "line-through" : "none",
                  color: task.completed ? "text.secondary" : "text.primary",
                  flex: 1,
                  wordBreak: "break-word",
                }}
              >
                {task.title}
              </Typography>
              <Chip
                label={priorityData.label}
                size="small"
                sx={{
                  backgroundColor: priorityData.color,
                  color: "white",
                  fontWeight: 600,
                  fontSize: "0.7rem",
                }}
              />
            </Box>

            {task.description && (
              <Typography
                variant="body2"
                color="text.secondary"
                mb={1}
                sx={{ wordBreak: "break-word" }}
              >
                {task.description}
              </Typography>
            )}

            {task.categories && task.categories.length > 0 && (
              <Box display="flex" gap={1} flexWrap="wrap">
                {task.categories.map((cat, idx) => (
                  <Chip
                    key={idx}
                    label={cat}
                    size="small"
                    variant="outlined"
                    sx={{ fontSize: "0.75rem" }}
                  />
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </CardContent>

      <CardActions sx={{ justifyContent: "flex-end", pt: 0, pb: 1.5, px: 2 }}>
        <Tooltip
          title={task.completed ? "Mark as active" : "Mark as completed"}
        >
          <IconButton
            onClick={() => onToggle(task.id)}
            color="primary"
            size="small"
          >
            {task.completed ? (
              <CheckCircleIcon />
            ) : (
              <RadioButtonUncheckedIcon />
            )}
          </IconButton>
        </Tooltip>
        <Tooltip title="Edit task">
          <IconButton onClick={() => onEdit(task)} color="primary" size="small">
            <EditIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete task">
          <IconButton
            onClick={() => onDelete(task.id)}
            color="error"
            size="small"
          >
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
};
