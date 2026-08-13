import React, { useEffect, useState } from "react";
import styled from "styled-components";
import WorkoutCard from "../components/cards/WorkoutCard";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers";
import { getWorkouts } from "../api";
import { CircularProgress, IconButton } from "@mui/material";
import toast from "react-hot-toast";
import WorkoutModal from "../components/cards/WorkoutModal";
import DeleteConfirmModal from "../components/cards/DeleConfirmModal";
import { DeleteOutline, EditOutlined, AddRounded, CalendarMonthRounded, FitnessCenterOutlined } from "@mui/icons-material";
import AddWorkoutModal from "../components/cards/AddWorkoutModal";

const Container = styled.div`
  flex: 1;
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 32px 24px;
`;

const Wrapper = styled.div`
  flex: 1;
  max-width: 1600px;
  display: flex;
  gap: 32px;
  @media (max-width: 900px) {
    flex-direction: column;
    gap: 24px;
  }
`;

const Left = styled.div`
  flex: 0.3;
  min-width: 300px;
  height: fit-content;
  padding: 24px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255, 255, 255, 0.08)"};
  border-radius: 20px;
  box-shadow: ${({ theme }) => theme.shadow};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const TitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const IconPill = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: rgba(99, 102, 241, 0.15);
  color: ${({ theme }) => theme.primary};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Title = styled.div`
  font-weight: 700;
  font-size: 17px;
  color: ${({ theme }) => theme.text_primary};
  letter-spacing: -0.3px;
`;

const Right = styled.div`
  flex: 1;
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const SecTitle = styled.h2`
  font-size: 22px;
  font-weight: 800;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
  letter-spacing: -0.4px;
`;

const CardWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 60px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
  position: absolute;
  top: 12px;
  right: 12px;
  opacity: 0;
  transition: opacity 0.3s ease, transform 0.3s ease;
  transform: translateY(-4px);
  z-index: 5;
`;

const CardContainer = styled.div`
  position: relative;
  width: 100%;

  &:hover ${ActionButtons} {
    opacity: 1;
    transform: translateY(0);
  }
`;

const ActionIconButton = styled(IconButton)`
  && {
    background: ${({ theme }) => theme.card || "#1E293B"};
    backdrop-filter: blur(12px);
    border: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,0.15)"};
    color: ${({ theme }) => theme.text_primary};
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    transition: all 0.2s ease;

    &:hover {
      background: ${({ color }) => color === "error" ? "#EF4444" : "#6366F1"};
      color: white;
      transform: scale(1.1);
    }
  }
`;

const AddWorkoutBtn = styled.button`
  background: linear-gradient(135deg, ${({ theme }) => theme.primary} 0%, ${({ theme }) => theme.secondary} 100%);
  color: white;
  border: none;
  padding: 14px 20px;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 8px 24px rgba(99, 102, 241, 0.35);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(99, 102, 241, 0.5);
  }
`;

const EmptyState = styled.div`
  padding: 60px 24px;
  text-align: center;
  background: ${({ theme }) => theme.card};
  border: 1px dashed ${({ theme }) => theme.border || "rgba(255, 255, 255, 0.15)"};
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  color: ${({ theme }) => theme.text_secondary};
`;

const EmptyIcon = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 20px;
  background: rgba(99, 102, 241, 0.1);
  color: ${({ theme }) => theme.primary};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Workouts = () => {
  const [todaysWorkouts, setTodaysWorkouts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState("");
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [addWorkoutModalOpen, setAddWorkoutModalOpen] = useState(false);

  const getTodaysWorkout = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("fittrack-app-token");
      const res = await getWorkouts(token, date ? date : "");
      setTodaysWorkouts(res?.data?.todaysWorkouts || []);
    } catch (error) {
      toast.error("Failed to load workouts");
      console.error("Error loading workouts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (workout) => {
    setSelectedWorkout(workout);
    setEditModalOpen(true);
  };

  const handleDeleteClick = (workout) => {
    setSelectedWorkout(workout);
    setDeleteModalOpen(true);
  };

  const handleWorkoutUpdated = (updatedWorkout) => {
    setTodaysWorkouts((prev) =>
      prev.map((w) => (w._id === updatedWorkout._id ? updatedWorkout : w))
    );
  };

  const handleWorkoutDeleted = (deletedWorkoutId) => {
    setTodaysWorkouts((prev) => prev.filter((w) => w._id !== deletedWorkoutId));
  };

  useEffect(() => {
    getTodaysWorkout();
  }, [date]);

  return (
    <Container className="animate-fade-in">
      <Wrapper>
        <Left>
          <TitleGroup>
            <IconPill>
              <CalendarMonthRounded sx={{ fontSize: 20 }} />
            </IconPill>
            <Title>Select Workout Date</Title>
          </TitleGroup>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DateCalendar
              onChange={(e) => setDate(`${e.$M + 1}/${e.$D}/${e.$y}`)}
            />
          </LocalizationProvider>
          <AddWorkoutBtn onClick={() => setAddWorkoutModalOpen(true)}>
            <AddRounded sx={{ fontSize: 20 }} />
            Add Workout for {date || "Today"}
          </AddWorkoutBtn>
        </Left>

        <Right>
          <Section>
            <SecTitle>
              {date ? `Workouts for ${date}` : "Today's Logged Workouts"}
            </SecTitle>
            {loading ? (
              <div style={{ display: "flex", justifyContent: "center", padding: "60px" }}>
                <CircularProgress sx={{ color: "#6366F1" }} />
              </div>
            ) : (
              <CardWrapper>
                {todaysWorkouts.length > 0 ? (
                  todaysWorkouts.map((workout) => (
                    <CardContainer key={workout._id}>
                      <WorkoutCard workout={workout} />
                      <ActionButtons>
                        <ActionIconButton
                          size="small"
                          onClick={() => handleEditClick(workout)}
                        >
                          <EditOutlined fontSize="small" />
                        </ActionIconButton>
                        <ActionIconButton
                          size="small"
                          color="error"
                          onClick={() => handleDeleteClick(workout)}
                        >
                          <DeleteOutline fontSize="small" />
                        </ActionIconButton>
                      </ActionButtons>
                    </CardContainer>
                  ))
                ) : (
                  <EmptyState style={{ gridColumn: "1 / -1" }}>
                    <EmptyIcon>
                      <FitnessCenterOutlined sx={{ fontSize: 32 }} />
                    </EmptyIcon>
                    <div style={{ fontWeight: 700, fontSize: "18px", color: "inherit" }}>
                      No Workouts Found for {date || "Today"}
                    </div>
                    <div style={{ fontSize: "14px" }}>
                      Log a workout for this date using the button below.
                    </div>
                    <AddWorkoutBtn style={{ marginTop: "8px" }} onClick={() => setAddWorkoutModalOpen(true)}>
                      <AddRounded sx={{ fontSize: 20 }} />
                      Add Workout
                    </AddWorkoutBtn>
                  </EmptyState>
                )}
              </CardWrapper>
            )}
          </Section>
        </Right>
      </Wrapper>

      <AddWorkoutModal
        open={addWorkoutModalOpen}
        onClose={() => setAddWorkoutModalOpen(false)}
        date={date || new Date().toLocaleDateString()}
        onWorkoutAdded={getTodaysWorkout}
      />

      <WorkoutModal
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        workout={selectedWorkout}
        onWorkoutUpdated={handleWorkoutUpdated}
      />

      <DeleteConfirmModal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        workout={selectedWorkout}
        onWorkoutDeleted={handleWorkoutDeleted}
      />
    </Container>
  );
};

export default Workouts;

