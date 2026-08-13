import React, { useState } from "react";
import styled from "styled-components";
import LogoImg from "../utils/Images/Logo.png";
import { Link as LinkR, NavLink } from "react-router-dom";
import { MenuRounded, CloseRounded, DarkModeOutlined, LightModeOutlined, LogoutRounded } from "@mui/icons-material";
import { Avatar, IconButton, Tooltip } from "@mui/material";
import { useDispatch } from "react-redux";
import { logout } from "../redux/reducers/userSlice";

const Nav = styled.div`
  background: ${({ theme }) => theme.navbar};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  position: sticky;
  top: 0;
  z-index: 1000;
  color: white;
  border-bottom: 1px solid ${({ theme }) => theme.border || "rgba(255, 255, 255, 0.08)"};
  transition: all 0.3s ease;
`;

const NavContainer = styled.div`
  width: 100%;
  max-width: 1400px;
  padding: 0 24px;
  display: flex;
  gap: 14px;
  align-items: center;
  justify-content: space-between;
  font-size: 1rem;
`;

const NavLogo = styled(LinkR)`
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 800;
  font-size: 22px;
  text-decoration: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary} 0%, ${({ theme }) => theme.secondary} 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.5px;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.02);
  }
`;

const LogoIconWrapper = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%);
  border: 1px solid rgba(255, 255, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 14px rgba(99, 102, 241, 0.25);
`;

const Logo = styled.img`
  height: 28px;
  width: 28px;
  object-fit: contain;
`;

const Mobileicon = styled.div`
  color: ${({ theme }) => theme.text_primary};
  display: none;
  cursor: pointer;
  @media screen and (max-width: 768px) {
    display: flex;
    align-items: center;
  }
`;

const NavItems = styled.ul`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 36px;
  padding: 0 6px;
  list-style: none;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

const Navlink = styled(NavLink)`
  display: flex;
  align-items: center;
  color: ${({ theme }) => theme.text_secondary};
  font-weight: 600;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  position: relative;
  padding: 6px 0;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }

  &.active {
    color: ${({ theme }) => theme.primary};
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 2.5px;
      background: linear-gradient(90deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.secondary});
      border-radius: 999px;
      box-shadow: 0 2px 8px ${({ theme }) => theme.primary + "80"};
    }
  }
`;

const UserContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  align-items: center;
`;

const ThemeToggleBtn = styled.button`
  background: ${({ theme }) => theme.input || "rgba(255,255,255,0.05)"};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,0.1)"};
  color: ${({ theme }) => theme.text_primary};
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.primary + "20"};
    color: ${({ theme }) => theme.primary};
    border-color: ${({ theme }) => theme.primary + "40"};
    transform: rotate(15deg);
  }
`;

const UserBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 12px 4px 4px;
  background: ${({ theme }) => theme.input || "rgba(255,255,255,0.05)"};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,0.1)"};
  border-radius: 999px;
`;

const UserName = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  @media screen and (max-width: 600px) {
    display: none;
  }
`;

const LogoutBtn = styled.button`
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.2);
  color: #EF4444;
  padding: 8px 16px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.3s ease;

  &:hover {
    background: #EF4444;
    color: white;
    box-shadow: 0 4px 14px rgba(239, 68, 68, 0.35);
  }
`;

const MobileMenu = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 20px;
  padding: 24px 32px;
  list-style: none;
  width: 100%;
  background: ${({ theme }) => theme.card};
  backdrop-filter: blur(20px);
  position: absolute;
  top: 80px;
  left: 0;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  transform: ${({ isOpen }) => (isOpen ? "translateY(0)" : "translateY(-120%)")};
  opacity: ${({ isOpen }) => (isOpen ? "1" : "0")};
  visibility: ${({ isOpen }) => (isOpen ? "visible" : "hidden")};
  border-bottom: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,0.1)"};
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  z-index: 999;
`;

const Navbar = ({ currentUser, darkMode, toggleTheme }) => {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Nav>
      <NavContainer>
        <Mobileicon onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <CloseRounded sx={{ color: "inherit" }} /> : <MenuRounded sx={{ color: "inherit" }} />}
        </Mobileicon>

        <NavLogo to="/">
          <LogoIconWrapper>
            <Logo src={LogoImg} alt="Fittrack Logo" />
          </LogoIconWrapper>
          Fittrack
        </NavLogo>

        <NavItems>
          <Navlink to="/">Dashboard</Navlink>
          <Navlink to="/workouts">Workouts</Navlink>
          <Navlink to="/nutrition">Nutrition</Navlink>
        </NavItems>

        <UserContainer>
          {toggleTheme && (
            <Tooltip title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}>
              <ThemeToggleBtn onClick={toggleTheme}>
                {darkMode ? <LightModeOutlined sx={{ fontSize: 20 }} /> : <DarkModeOutlined sx={{ fontSize: 20 }} />}
              </ThemeToggleBtn>
            </Tooltip>
          )}

          <UserBadge>
            <Avatar
              src={currentUser?.img}
              sx={{
                width: 32,
                height: 32,
                bgcolor: "#6366F1",
                fontSize: 14,
                fontWeight: 700,
                boxShadow: "0 2px 8px rgba(99, 102, 241, 0.4)"
              }}
            >
              {currentUser?.name ? currentUser.name[0].toUpperCase() : "U"}
            </Avatar>
            <UserName>{currentUser?.name || "User"}</UserName>
          </UserBadge>

          <LogoutBtn onClick={() => dispatch(logout())}>
            <LogoutRounded sx={{ fontSize: 18 }} />
            <span className="logout-text">Logout</span>
          </LogoutBtn>
        </UserContainer>

        <MobileMenu isOpen={isOpen}>
          <Navlink to="/" onClick={() => setIsOpen(false)}>Dashboard</Navlink>
          <Navlink to="/workouts" onClick={() => setIsOpen(false)}>Workouts</Navlink>
          <Navlink to="/nutrition" onClick={() => setIsOpen(false)}>Nutrition</Navlink>
        </MobileMenu>
      </NavContainer>
    </Nav>
  );
};

export default Navbar;

