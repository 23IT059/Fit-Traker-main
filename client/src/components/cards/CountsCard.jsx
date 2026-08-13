import React from "react";
import styled from "styled-components";
import { TrendingUpRounded } from "@mui/icons-material";

const Card = styled.div`
  flex: 1;
  min-width: 260px;
  padding: 24px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255, 255, 255, 0.08)"};
  border-radius: 20px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  box-shadow: ${({ theme }) => theme.shadow || "0 10px 30px rgba(0, 0, 0, 0.2)"};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.secondary});
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 36px rgba(99, 102, 241, 0.2);
    border-color: ${({ theme }) => theme.primary + "40"};

    &::before {
      opacity: 1;
    }
  }

  @media (max-width: 600px) {
    padding: 18px;
  }
`;

const Left = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Title = styled.div`
  font-weight: 600;
  font-size: 15px;
  color: ${({ theme }) => theme.text_secondary};
  letter-spacing: 0.2px;
  text-transform: uppercase;
`;

const ValueRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 6px;
  flex-wrap: wrap;
`;

const Value = styled.div`
  font-weight: 800;
  font-size: 32px;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1;

  @media (max-width: 600px) {
    font-size: 26px;
  }
`;

const Unit = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_secondary};
`;

const TrendBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  background: rgba(16, 185, 129, 0.15);
  color: ${({ theme }) => theme.green};
  border: 1px solid rgba(16, 185, 129, 0.3);
`;

const Desc = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondary};
  margin-top: 4px;
`;

const IconWrapper = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ bg }) => bg || "rgba(99, 102, 241, 0.12)"};
  color: ${({ color }) => color || "#6366F1"};
  border: 1px solid ${({ color }) => color ? color + "30" : "rgba(99, 102, 241, 0.3)"};
  box-shadow: 0 6px 16px ${({ color }) => color ? color + "20" : "rgba(0, 0, 0, 0.1)"};
  transition: transform 0.3s ease;

  ${Card}:hover & {
    transform: scale(1.1) rotate(5deg);
  }
`;

const CountsCard = ({ item, data }) => {
  const val = data && data[item.key] !== undefined ? data[item.key] : 0;

  return (
    <Card className="animate-fade-in">
      <Left>
        <Title>{item.name}</Title>
        <ValueRow>
          <Value>{typeof val === 'number' ? (Number.isInteger(val) ? val : val.toFixed(2)) : val}</Value>
          {item.unit && <Unit>{item.unit}</Unit>}
          <TrendBadge>
            <TrendingUpRounded sx={{ fontSize: 14 }} />
            +10%
          </TrendBadge>
        </ValueRow>
        <Desc>{item.desc}</Desc>
      </Left>
      <IconWrapper color={item.color} bg={item.lightColor}>
        {item.icon}
      </IconWrapper>
    </Card>
  );
};

export default CountsCard;

