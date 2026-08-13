import { ThemeProvider, styled } from "styled-components";
import { darkTheme, lightTheme } from "./utils/Themes";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Authentication from "./pages/Authentication";
import { useState } from "react";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Workouts from "./pages/Workouts";
import Nutrition from "./pages/Nutrition";
import Otp from "./pages/Otp";
import { Toaster } from "react-hot-toast";

const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text_primary};
  overflow-x: hidden;
  overflow-y: auto;
  transition: background-color 0.3s ease, color 0.3s ease;
`;

function App() {
  const userState = useSelector((state) => state?.user);
  const currentUser = userState?.currentUser;

  // Theme state: dark mode by default for premium aesthetic
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("fittrack-theme");
    return saved ? saved === "dark" : true;
  });

  const toggleTheme = () => {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem("fittrack-theme", next ? "dark" : "light");
      return next;
    });
  };

  const currentTheme = darkMode ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={currentTheme}>
      <BrowserRouter>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: currentTheme.card,
              color: currentTheme.text_primary,
              border: `1px solid ${currentTheme.border || "rgba(255,255,255,0.1)"}`,
              backdropFilter: "blur(16px)",
              fontWeight: 500,
              borderRadius: "12px",
              boxShadow: currentTheme.shadow,
            },
            success: {
              iconTheme: {
                primary: currentTheme.green,
                secondary: "white",
              },
            },
            error: {
              iconTheme: {
                primary: currentTheme.red,
                secondary: "white",
              },
            },
          }}
        />
        {currentUser ? (
          <Container>
            <Navbar
              currentUser={currentUser}
              darkMode={darkMode}
              toggleTheme={toggleTheme}
            />
            <Routes>
              <Route path="/" exact element={<Dashboard />} />
              <Route path="/workouts" exact element={<Workouts />} />
              <Route path="/nutrition" exact element={<Nutrition />} />
              {/* Fallback route for legacy spelling */}
              <Route path="/nutration" element={<Navigate to="/nutrition" replace />} />
              <Route path="/otp" exact element={<Otp />} />
            </Routes>
          </Container>
        ) : (
          <Container>
            <Authentication />
          </Container>
        )}
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;

