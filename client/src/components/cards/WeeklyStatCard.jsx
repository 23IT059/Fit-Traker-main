import React from "react";
import styled, { useTheme } from "styled-components";
import { BarChart } from "@mui/x-charts/BarChart";
import { BarChartOutlined } from "@mui/icons-material";

const Card = styled.div`
  flex: 1;
  min-width: 320px;
  padding: 24px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255, 255, 255, 0.08)"};
  border-radius: 20px;
  box-shadow: ${({ theme }) => theme.shadow || "0 10px 30px rgba(0, 0, 0, 0.2)"};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    box-shadow: 0 16px 36px rgba(99, 102, 241, 0.2);
    border-color: ${({ theme }) => theme.primary + "40"};
  }

  @media (max-width: 600px) {
    padding: 18px;
    min-width: 100%;
  }
`;

const Header = styled.div`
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

const WeeklyStatCard = ({ data }) => {
  const theme = useTheme();

  return (
    <Card className="animate-fade-in">
      <Header>
        <IconPill>
          <BarChartOutlined sx={{ fontSize: 20 }} />
        </IconPill>
        <Title>Weekly Calories Burned</Title>
      </Header>
      {data?.totalWeeksCaloriesBurnt ? (
        <BarChart
          xAxis={[
            {
              scaleType: "band",
              data: data?.totalWeeksCaloriesBurnt?.weeks || [],
              tickLabelStyle: { fill: theme.text_secondary, fontSize: 12, fontWeight: 500 },
            },
          ]}
          yAxis={[
            {
              tickLabelStyle: { fill: theme.text_secondary, fontSize: 12 },
            },
          ]}
          series={[
            {
              data: data?.totalWeeksCaloriesBurnt?.caloriesBurned || [],
              color: theme.primary || "#6366F1",
              label: "Calories (kcal)",
            },
          ]}
          height={280}
          borderRadius={8}
          margin={{ top: 20, right: 20, bottom: 40, left: 40 }}
          sx={{
            ".MuiChartsAxis-line": { stroke: theme.text_secondary + "40" },
            ".MuiChartsAxis-tick": { stroke: theme.text_secondary + "40" },
          }}
        />
      ) : (
        <div style={{ padding: "40px", textAlign: "center", color: theme.text_secondary }}>
          Loading stats...
        </div>
      )}
    </Card>
  );
};

export default WeeklyStatCard;

