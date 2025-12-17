import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Paper,
} from "@mui/material";
import {
  CheckCircle as CheckCircleIcon,
  RadioButtonUnchecked as RadioButtonUncheckedIcon,
  Assignment as AssignmentIcon,
} from "@mui/icons-material";

export const StatsDashboard = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const active = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const priorityCounts = {
    low: tasks.filter((t) => t.priority === "low").length,
    medium: tasks.filter((t) => t.priority === "medium").length,
    high: tasks.filter((t) => t.priority === "high").length,
  };

  const categoryStats = {};
  tasks.forEach((task) => {
    task.categories?.forEach((cat) => {
      categoryStats[cat] = (categoryStats[cat] || 0) + 1;
    });
  });

  const topCategories = Object.entries(categoryStats)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight={600} mb={3}>
        📊 Task Statistics Dashboard
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              height: "100%",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            }}
          >
            <CardContent>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Box>
                  <Typography color="white" gutterBottom sx={{ opacity: 0.9 }}>
                    Total Tasks
                  </Typography>
                  <Typography variant="h3" color="white" fontWeight={700}>
                    {total}
                  </Typography>
                </Box>
                <AssignmentIcon
                  sx={{ fontSize: 48, color: "white", opacity: 0.8 }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              height: "100%",
              background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
            }}
          >
            <CardContent>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Box>
                  <Typography color="white" gutterBottom sx={{ opacity: 0.9 }}>
                    Completed
                  </Typography>
                  <Typography variant="h3" color="white" fontWeight={700}>
                    {completed}
                  </Typography>
                </Box>
                <CheckCircleIcon
                  sx={{ fontSize: 48, color: "white", opacity: 0.8 }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              height: "100%",
              background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
            }}
          >
            <CardContent>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Box>
                  <Typography color="white" gutterBottom sx={{ opacity: 0.9 }}>
                    Active
                  </Typography>
                  <Typography variant="h3" color="white" fontWeight={700}>
                    {active}
                  </Typography>
                </Box>
                <RadioButtonUncheckedIcon
                  sx={{ fontSize: 48, color: "white", opacity: 0.8 }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              height: "100%",
              background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
            }}
          >
            <CardContent>
              <Box>
                <Typography color="white" gutterBottom sx={{ opacity: 0.9 }}>
                  Completion Rate
                </Typography>
                <Typography variant="h3" color="white" fontWeight={700}>
                  {completionRate}%
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={completionRate}
                  sx={{
                    mt: 1,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: "rgba(255,255,255,0.3)",
                    "& .MuiLinearProgress-bar": {
                      backgroundColor: "white",
                    },
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Priority Distribution */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600} mb={3}>
                Priority Distribution
              </Typography>

              <Box display="flex" flexDirection="column" gap={2.5}>
                <Box>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={1}
                  >
                    <Typography variant="body2" color="text.secondary">
                      High Priority
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {priorityCounts.high} tasks
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={total > 0 ? (priorityCounts.high / total) * 100 : 0}
                    color="error"
                    sx={{ height: 10, borderRadius: 5 }}
                  />
                </Box>

                <Box>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={1}
                  >
                    <Typography variant="body2" color="text.secondary">
                      Medium Priority
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {priorityCounts.medium} tasks
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={
                      total > 0 ? (priorityCounts.medium / total) * 100 : 0
                    }
                    color="warning"
                    sx={{ height: 10, borderRadius: 5 }}
                  />
                </Box>

                <Box>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={1}
                  >
                    <Typography variant="body2" color="text.secondary">
                      Low Priority
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {priorityCounts.low} tasks
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={total > 0 ? (priorityCounts.low / total) * 100 : 0}
                    color="success"
                    sx={{ height: 10, borderRadius: 5 }}
                  />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600} mb={3}>
                Top Categories
              </Typography>

              {topCategories.length > 0 ? (
                <Box display="flex" flexDirection="column" gap={2}>
                  {topCategories.map(([category, count]) => (
                    <Box key={category}>
                      <Box
                        display="flex"
                        justifyContent="space-between"
                        alignItems="center"
                        mb={1}
                      >
                        <Typography variant="body2" color="text.secondary">
                          {category}
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {count} tasks
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={(count / total) * 100}
                        sx={{ height: 8, borderRadius: 4 }}
                      />
                    </Box>
                  ))}
                </Box>
              ) : (
                <Box textAlign="center" py={4}>
                  <Typography variant="body2" color="text.secondary">
                    No categories yet. Add categories to your tasks to see
                    statistics here.
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
