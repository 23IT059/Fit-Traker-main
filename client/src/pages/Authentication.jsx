import React, { useState } from "react";
import styled from "styled-components";
import LogoImage from "../utils/Images/Logo.png";
import AuthImage from "../utils/Images/AuthImage.jpg";
import SignIn from "../components/SignIn";
import SignUp from "../components/SignUp";
import { FitnessCenter, AutoAwesome, QueryStats } from "@mui/icons-material";

const Container = styled.div`
  flex: 1;
  width: 100%;
  min-height: 100vh;
  display: flex;
  background: ${({ theme }) => theme.bg};
  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

const Left = styled.div`
  flex: 1.2;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 48px;
  overflow: hidden;
  background: radial-gradient(circle at top left, rgba(99, 102, 241, 0.3) 0%, rgba(15, 23, 42, 0.95) 70%);

  @media (max-width: 900px) {
    display: none;
  }
`;

const ImageBackground = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.25;
  mix-blend-mode: overlay;
  z-index: 1;
`;

const LogoGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  z-index: 10;
`;

const LogoIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.4) 0%, rgba(236, 72, 153, 0.4) 100%);
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(99, 102, 241, 0.3);
`;

const LogoImg = styled.img`
  height: 28px;
  width: 28px;
  object-fit: contain;
`;

const BrandName = styled.span`
  font-weight: 800;
  font-size: 24px;
  background: linear-gradient(135deg, #FFFFFF 0%, ${({ theme }) => theme.primary} 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.5px;
`;

const HeroContent = styled.div`
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 540px;
  margin-top: auto;
  margin-bottom: 40px;
`;

const HeroTitle = styled.h1`
  font-size: 44px;
  font-weight: 800;
  color: white;
  line-height: 1.15;
  letter-spacing: -1px;

  span {
    background: linear-gradient(135deg, #6366F1 0%, #EC4899 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 17px;
  color: #94A3B8;
  line-height: 1.6;
  margin: 0;
`;

const FeaturePillGroup = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const FeaturePill = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(12px);
  color: white;
  font-size: 13px;
  font-weight: 600;
`;

const Right = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 60px 40px;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.bg};
  position: relative;

  @media (max-width: 600px) {
    padding: 32px 20px;
  }
`;

const AuthCard = styled.div`
  width: 100%;
  max-width: 460px;
  padding: 40px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255, 255, 255, 0.08)"};
  border-radius: 28px;
  box-shadow: ${({ theme }) => theme.shadow || "0 20px 40px rgba(0, 0, 0, 0.3)"};
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  display: flex;
  flex-direction: column;
  gap: 28px;

  @media (max-width: 480px) {
    padding: 24px;
    border-radius: 20px;
  }
`;

const SwitchText = styled.div`
  font-size: 14px;
  text-align: center;
  color: ${({ theme }) => theme.text_secondary};
`;

const SwitchButton = styled.span`
  color: ${({ theme }) => theme.primary};
  cursor: pointer;
  font-weight: 700;
  margin-left: 4px;
  transition: all 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.secondary};
    text-decoration: underline;
  }
`;

const Authentication = () => {
  const [login, setLogin] = useState(false);

  return (
    <Container className="animate-fade-in">
      <Left>
        <ImageBackground src={AuthImage} alt="Fitness Background" />
        <LogoGroup>
          <LogoIcon>
            <LogoImg src={LogoImage} alt="Logo" />
          </LogoIcon>
          <BrandName>Fittrack AI</BrandName>
        </LogoGroup>

        <HeroContent>
          <HeroTitle>
            Elevate Your Fitness <span>Performance</span>
          </HeroTitle>
          <HeroSubtitle>
            Intelligent workout parsing, real-time macronutrient analytics, and personalized progress tracking.
          </HeroSubtitle>
          <FeaturePillGroup>
            <FeaturePill>
              <AutoAwesome sx={{ fontSize: 16, color: "#6366F1" }} />
              AI Natural Syntax
            </FeaturePill>
            <FeaturePill>
              <QueryStats sx={{ fontSize: 16, color: "#10B981" }} />
              Macro Gauges
            </FeaturePill>
            <FeaturePill>
              <FitnessCenter sx={{ fontSize: 16, color: "#EC4899" }} />
              Workout Logs
            </FeaturePill>
          </FeaturePillGroup>
        </HeroContent>
      </Left>

      <Right>
        <AuthCard>
          {!login ? (
            <>
              <SignIn />
              <SwitchText>
                Don't have an account?
                <SwitchButton onClick={() => setLogin(true)}>Create Account</SwitchButton>
              </SwitchText>
            </>
          ) : (
            <>
              <SignUp />
              <SwitchText>
                Already have an account?
                <SwitchButton onClick={() => setLogin(false)}>Sign In</SwitchButton>
              </SwitchText>
            </>
          )}
        </AuthCard>
      </Right>
    </Container>
  );
};

export default Authentication;
