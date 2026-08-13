import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";
import { updateWorkout } from "../../api";
import toast from "react-hot-toast";
import { useTheme } from "styled-components";

const WorkoutModal = ({ open, onClose, workout, onWorkoutUpdated }) => {
  const theme = useTheme();
  const [formData, setFormData] = useState({
    workoutName: "",
    category: "",
    sets: 0,
    reps: 0,
    weight: 0,
    duration: 0,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (workout) {
      setFormData({
        workoutName: workout.workoutName || "",
        category: workout.category || "",
        sets: workout.sets || 0,
        reps: workout.reps || 0,
        weight: workout.weight || 0,
        duration: workout.duration || 0,
      });
    }
  }, [workout]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "workoutName" || name === "category" ? value : Number(value),
    }));
  };

  const handleSubmit = async () => {
    if (!formData.workoutName || !formData.category) {
      toast.error("Workout name and category are required");
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("fittrack-app-token");
      const response = await updateWorkout(token, workout._id, formData);

      toast.success("Workout updated successfully");
      onWorkoutUpdated(response.data.workout);
      onClose();
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Failed to update workout";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        style: {
          background: theme.card,
          color: theme.text_primary,
          borderRadius: "20px",
          border: `1px solid ${theme.border || "rgba(255,255,255,0.1)"}`,
          backdropFilter: "blur(20px)",
        },
      }}
    >
      <DialogTitle style={{ fontWeight: 700, fontSize: "20px" }}>Edit Workout Details</DialogTitle>
      <DialogContent>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            marginTop: "12px",
          }}
        >
          <TextField
            label="Workout Name"
            name="workoutName"
            value={formData.workoutName}
            onChange={handleChange}
            fullWidth
            required
            InputLabelProps={{ style: { color: theme.text_secondary } }}
            InputProps={{ style: { color: theme.text_primary } }}
          />

          <TextField
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            fullWidth
            required
            InputLabelProps={{ style: { color: theme.text_secondary } }}
            InputProps={{ style: { color: theme.text_primary } }}
          />

          <div style={{ display: "flex", gap: "16px" }}>
            <TextField
              label="Sets"
              name="sets"
              type="number"
              value={formData.sets}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ style: { color: theme.text_secondary } }}
              InputProps={{ style: { color: theme.text_primary } }}
            />
            <TextField
              label="Reps"
              name="reps"
              type="number"
              value={formData.reps}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ style: { color: theme.text_secondary } }}
              InputProps={{ style: { color: theme.text_primary } }}
            />
          </div>

          <div style={{ display: "flex", gap: "16px" }}>
            <TextField
              label="Weight (kg)"
              name="weight"
              type="number"
              value={formData.weight}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ style: { color: theme.text_secondary } }}
              InputProps={{ style: { color: theme.text_primary } }}
            />
            <TextField
              label="Duration (min)"
              name="duration"
              type="number"
              value={formData.duration}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ style: { color: theme.text_secondary } }}
              InputProps={{ style: { color: theme.text_primary } }}
            />
          </div>
        </div>
      </DialogContent>
      <DialogActions style={{ padding: "20px 24px" }}>
        <Button onClick={onClose} style={{ color: theme.text_secondary }}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={loading}
          style={{
            background: "linear-gradient(135deg, #6366F1 0%, #a855f7 100%)",
            color: "white",
            borderRadius: "10px",
            fontWeight: 700,
            textTransform: "none",
            padding: "8px 20px",
          }}
        >
          {loading ? <CircularProgress size={24} style={{ color: "white" }} /> : "Save Changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default WorkoutModal;
