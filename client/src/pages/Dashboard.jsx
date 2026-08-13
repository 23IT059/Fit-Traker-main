import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { counts } from "../utils/data";
import CountsCard from "../components/cards/CountsCard";
import WeeklyStatCard from "../components/cards/WeeklyStatCard";
import CategoryChart from "../components/cards/CategoryChart";
import AddWorkout from "../components/AddWorkout";
import WorkoutCard from "../components/cards/WorkoutCard";
import { addWorkout, getDashboardDetails, getWorkouts } from "../api";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { FitnessCenterOutlined, CalendarTodayRounded } from "@mui/icons-material";

const Container = styled.div`
  flex: 1;
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 32px 24px;
`;

const Wrapper = styled.div`
  flex: 1;
  max-width: 1400px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  @media (max-width: 600px) {
    gap: 20px;
  }
`;

const HeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
`;

const HeaderTitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Greeting = styled.h1`
  font-size: 28px;
  font-weight: 800;
  margin: 0;
  background: linear-gradient(135deg, ${({ theme }) => theme.text_primary} 0%, ${({ theme }) => theme.primary} 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.5px;

  @media (max-width: 600px) {
    font-size: 22px;
  }
`;

const Subtitle = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
`;

const DateBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255, 255, 255, 0.08)"};
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  box-shadow: ${({ theme }) => theme.shadow};
`;

const FlexWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  @media (max-width: 600px) {
    gap: 16px;
  }
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const SectionTitle = styled.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
`;

const CardWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 40px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const EmptyState = styled.div`
  padding: 48px 24px;
  text-align: center;
  background: ${({ theme }) => theme.card};
  border: 1px dashed ${({ theme }) => theme.border || "rgba(255, 255, 255, 0.15)"};
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  color: ${({ theme }) => theme.text_secondary};
`;

const EmptyIcon = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: rgba(99, 102, 241, 0.1);
  color: ${({ theme }) => theme.primary};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Dashboard = () => {
  const currentUser = useSelector((state) => state?.user?.currentUser);
  const [data, setData] = useState();
  const [buttonLoading, setButtonLoading] = useState(false);
  const [todaysWorkouts, setTodaysWorkouts] = useState([]);
  const [workout, setWorkout] = useState(`#Legs
-Back Squat
-5 setsX15 reps
-30 kg
-10 min`);

  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const dashboardData = async () => {
    try {
      const token = localStorage.getItem("fittrack-app-token");
      if (!token) return;
      const response = await getDashboardDetails(token);
      setData(response.data);
    } catch (error) {
      console.error("Dashboard data error:", error);
    }
  };

  const getTodaysWorkout = async () => {
    try {
      const token = localStorage.getItem("fittrack-app-token");
      if (!token) return;
      const response = await getWorkouts(token, "");
      setTodaysWorkouts(response?.data?.todaysWorkouts || []);
    } catch (error) {
      console.error("Today's workouts error:", error);
    }
  };

  const addNewWorkout = async () => {
    try {
      setButtonLoading(true);
      const token = localStorage.getItem("fittrack-app-token");

      await addWorkout(token, { workoutString: workout });
      toast.success("Workout logged successfully!");

      setTimeout(async () => {
        try {
          const dashboardResponse = await getDashboardDetails(token);
          setData(dashboardResponse.data);

          const todayWorkoutsResponse = await getWorkouts(token, "");
          setTodaysWorkouts(todayWorkoutsResponse?.data?.todaysWorkouts || []);
        } catch (refreshErr) {
          console.error("Error refreshing data:", refreshErr);
        } finally {
          setButtonLoading(false);
        }
      }, 800);
    } catch (err) {
      console.error("Error adding workout:", err);
      const errorMessage =
        err.response?.data?.message ||
        "Failed to add workout. Please check your format.";
      toast.error(errorMessage);
      setButtonLoading(false);
    }
  };

  useEffect(() => {
    dashboardData();
    getTodaysWorkout();
  }, []);

  return (
    <Container className="animate-fade-in">
      <Wrapper>
        <HeaderSection>
          <HeaderTitleGroup>
            <Greeting>Welcome back, {currentUser?.name || "Athlete"}! 👋</Greeting>
            <Subtitle>Here is your current fitness overview & analytics</Subtitle>
          </HeaderTitleGroup>
          <DateBadge>
            <CalendarTodayRounded sx={{ fontSize: 16, color: "#6366F1" }} />
            {formattedDate}
          </DateBadge>
        </HeaderSection>

        <FlexWrap>
          {counts.map((item) => (
            <CountsCard key={item.key} item={item} data={data} />
          ))}
        </FlexWrap>

        <FlexWrap>
          <WeeklyStatCard data={data} />
          <CategoryChart data={data} />
          <AddWorkout
            workout={workout}
            setWorkout={setWorkout}
            addNewWorkout={addNewWorkout}
            buttonLoading={buttonLoading}
          />
        </FlexWrap>

        <Section>
          <SectionHeader>
            <SectionTitle>Today's Logged Workouts</SectionTitle>
          </SectionHeader>

          {todaysWorkouts && todaysWorkouts.length > 0 ? (
            <CardWrapper>
              {todaysWorkouts.map((workoutItem, idx) => (
                <WorkoutCard key={workoutItem._id || idx} workout={workoutItem} />
              ))}
            </CardWrapper>
          ) : (
            <EmptyState>
              <EmptyIcon>
                <FitnessCenterOutlined sx={{ fontSize: 28 }} />
              </EmptyIcon>
              <div style={{ fontWeight: 600, fontSize: "16px", color: "inherit" }}>
                No Workouts Logged Today
              </div>
              <div style={{ fontSize: "13px" }}>
                Use the Quick Add Workout tool above to record your active session!
              </div>
            </EmptyState>
          )}
        </Section>
      </Wrapper>
    </Container>
  );
};

export default Dashboard;

