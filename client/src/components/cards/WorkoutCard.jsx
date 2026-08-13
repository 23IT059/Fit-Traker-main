import { FitnessCenterRounded, TimelapseRounded } from "@mui/icons-material";
import React from "react";
import styled from "styled-components";

const Card = styled.div`
  flex: 1;
  min-width: 280px;
  max-width: 400px;
  padding: 20px 22px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255, 255, 255, 0.08)"};
  border-radius: 18px;
  box-shadow: ${({ theme }) => theme.shadow || "0 10px 30px rgba(0, 0, 0, 0.15)"};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 32px rgba(99, 102, 241, 0.2);
    border-color: ${({ theme }) => theme.primary + "50"};
  }

  @media (max-width: 600px) {
    padding: 16px;
    min-width: 100%;
  }
`;

const Category = styled.div`
  width: fit-content;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.primary};
  background: linear-gradient(135deg, ${({ theme }) => theme.primary + "20"} 0%, ${({ theme }) => theme.secondary + "20"} 100%);
  border: 1px solid ${({ theme }) => theme.primary + "40"};
  padding: 4px 12px;
  border-radius: 999px;
`;

const Name = styled.div`
  font-size: 20px;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 700;
  letter-spacing: -0.3px;
`;

const SetsBadge = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondary};
  font-weight: 600;
  background: ${({ theme }) => theme.input || "rgba(255,255,255,0.04)"};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,0.08)"};
  padding: 6px 12px;
  border-radius: 10px;
  width: fit-content;
`;

const Flex = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 4px;
`;

const DetailPill = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
  background: ${({ theme }) => theme.input || "rgba(255,255,255,0.04)"};
  padding: 6px 12px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,0.08)"};
`;

const WorkoutCard = ({ workout }) => {
  return (
    <Card className="animate-fade-in">
      <Category>#{workout?.category || "Workout"}</Category>
      <Name>{workout?.workoutName}</Name>
      <SetsBadge>
        {workout?.sets || 0} sets &bull; {workout?.reps || 0} reps
      </SetsBadge>
      <Flex>
        <DetailPill>
          <FitnessCenterRounded sx={{ fontSize: 18, color: "#6366F1" }} />
          {workout?.weight || 0} kg
        </DetailPill>
        <DetailPill>
          <TimelapseRounded sx={{ fontSize: 18, color: "#EC4899" }} />
          {workout?.duration || 0} min
        </DetailPill>
      </Flex>
    </Card>
  );
};

export default WorkoutCard;

