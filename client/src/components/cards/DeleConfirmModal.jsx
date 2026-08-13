import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  CircularProgress,
} from "@mui/material";
import { deleteWorkout } from "../../api/index";
import toast from "react-hot-toast";
import { useTheme } from "styled-components";

const DeleteConfirmModal = ({ open, onClose, workout, onWorkoutDeleted }) => {
  const theme = useTheme();
  const [loading, setLoading] = React.useState(false);

  const handleDelete = async () => {
    if (!workout?._id) return;

    setLoading(true);
    try {
      const token = localStorage.getItem("fittrack-app-token");
      await deleteWorkout(token, workout._id);

      toast.success("Workout deleted successfully");
      onWorkoutDeleted(workout._id);
      onClose();
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Failed to delete workout";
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
      <DialogTitle style={{ fontWeight: 700, fontSize: "20px" }}>Delete Workout</DialogTitle>
      <DialogContent>
        <Typography style={{ color: theme.text_secondary }}>
          Are you sure you want to delete the workout{" "}
          <strong style={{ color: theme.text_primary }}>"{workout?.workoutName}"</strong>? This action cannot be undone.
        </Typography>
      </DialogContent>
      <DialogActions style={{ padding: "20px 24px" }}>
        <Button onClick={onClose} style={{ color: theme.text_secondary }}>
          Cancel
        </Button>
        <Button
          onClick={handleDelete}
          variant="contained"
          color="error"
          disabled={loading}
          style={{
            borderRadius: "10px",
            fontWeight: 700,
            textTransform: "none",
            padding: "8px 20px",
          }}
        >
          {loading ? <CircularProgress size={24} style={{ color: "white" }} /> : "Delete Workout"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmModal;
