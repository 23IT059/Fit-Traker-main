import React from "react";
import styled, { useTheme } from "styled-components";
import { PieChart } from "@mui/x-charts/PieChart";
import { PieChartOutline } from "@mui/icons-material";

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
    box-shadow: 0 16px 36px rgba(236, 72, 153, 0.2);
    border-color: ${({ theme }) => theme.secondary + "40"};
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
  background: rgba(236, 72, 153, 0.15);
  color: ${({ theme }) => theme.secondary};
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

const CategoryChart = ({ data }) => {
  const theme = useTheme();

  return (
    <Card className="animate-fade-in">
      <Header>
        <IconPill>
          <PieChartOutline sx={{ fontSize: 20 }} />
        </IconPill>
        <Title>Workout Categories Breakdown</Title>
      </Header>
      {data?.pieChartData && data?.pieChartData.length > 0 ? (
        <PieChart
          series={[
            {
              data: data?.pieChartData,
              innerRadius: 40,
              outerRadius: 100,
              paddingAngle: 4,
              cornerRadius: 8,
              highlightScope: { faded: "global", highlighted: "item" },
              faded: { innerRadius: 30, additionalRadius: -5, color: "gray" },
            },
          ]}
          height={280}
          margin={{ top: 10, bottom: 20, left: 10, right: 10 }}
        />
      ) : (
        <div style={{ padding: "60px", textAlign: "center", color: theme.text_secondary, fontSize: "14px" }}>
          No workout categories data recorded yet.
        </div>
      )}
    </Card>
  );
};

export default CategoryChart;

