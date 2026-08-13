import React, { useState } from "react";
import styled from "styled-components";
import TextInput from "./TextInput";
import Button from "./Button";
import { AddTaskRounded, HelpOutlineRounded, CheckCircleOutlineRounded } from "@mui/icons-material";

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
    box-shadow: 0 16px 36px rgba(16, 185, 129, 0.15);
    border-color: ${({ theme }) => theme.accent + "40"};
  }

  @media (max-width: 600px) {
    padding: 18px;
    min-width: 100%;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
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
  background: rgba(16, 185, 129, 0.15);
  color: ${({ theme }) => theme.accent || "#10B981"};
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

const PresetsWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
`;

const PresetLabel = styled.span`
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_secondary};
`;

const PresetChip = styled.button`
  background: ${({ theme }) => theme.input || "rgba(255, 255, 255, 0.05)"};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255, 255, 255, 0.1)"};
  color: ${({ theme }) => theme.primary};
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.primary + "20"};
    border-color: ${({ theme }) => theme.primary};
    transform: translateY(-2px);
  }
`;

const ExampleFormat = styled.pre`
  background: ${({ theme }) => theme.input || "rgba(0, 0, 0, 0.2)"};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255, 255, 255, 0.1)"};
  border-radius: 12px;
  padding: 12px;
  font-family: 'Consolas', 'Courier New', monospace;
  font-size: 12px;
  color: ${({ theme }) => theme.text_primary};
  overflow-x: auto;
  white-space: pre-wrap;
  line-height: 1.5;
`;

const ValidationInfo = styled.div`
  font-size: 12px;
  padding: 8px 12px;
  border-radius: 8px;
  background: rgba(239, 68, 68, 0.1);
  color: ${({ theme }) => theme.red};
  border: 1px solid rgba(239, 68, 68, 0.2);
`;

const SuccessInfo = styled.div`
  font-size: 12px;
  padding: 8px 12px;
  border-radius: 8px;
  background: rgba(16, 185, 129, 0.1);
  color: ${({ theme }) => theme.green};
  border: 1px solid rgba(16, 185, 129, 0.2);
  display: flex;
  align-items: center;
  gap: 6px;
`;

const AddWorkout = ({ workout, setWorkout, addNewWorkout, buttonLoading }) => {
  const [showHelp, setShowHelp] = useState(false);

  const presets = [
    { category: "Legs", name: "Squat", sets: "4 setsX12 reps", weight: "60 kg", duration: "15 min" },
    { category: "Chest", name: "Bench Press", sets: "3 setsX10 reps", weight: "50 kg", duration: "12 min" },
    { category: "Back", name: "Pull-ups", sets: "3 setsX8 reps", weight: "0 kg", duration: "10 min" },
    { category: "Arms", name: "Bicep Curls", sets: "3 setsX15 reps", weight: "15 kg", duration: "8 min" },
    { category: "Cardio", name: "Running", sets: "1 setsX1 reps", weight: "0 kg", duration: "25 min" }
  ];

  const applyPreset = (preset) => {
    const formatted = `#${preset.category}\n-${preset.name}\n-${preset.sets}\n-${preset.weight}\n-${preset.duration}`;
    setWorkout(formatted);
  };

  const validateWorkoutFormat = (text) => {
    if (!text || !text.trim()) return { isValid: false, errors: ["Workout field is empty"] };

    const errors = [];
    const lines = text.split('\n').filter(line => line.trim());

    if (lines.length < 5) {
      errors.push("Requires at least 5 lines (Category, Exercise, Sets/Reps, Weight, Duration)");
    }

    if (!lines.some(line => line.startsWith('#'))) {
      errors.push("Include a category tag starting with # (e.g. #Legs)");
    }

    if (!lines.some(line => line.startsWith('-'))) {
      errors.push("Exercise items must start with - (e.g. -Squat)");
    }

    return { isValid: errors.length === 0, errors };
  };

  const validation = validateWorkoutFormat(workout);

  return (
    <Card className="animate-fade-in">
      <Header>
        <TitleGroup>
          <IconPill>
            <AddTaskRounded sx={{ fontSize: 20 }} />
          </IconPill>
          <Title>Quick Add Workout</Title>
        </TitleGroup>
        <button
          onClick={() => setShowHelp(!showHelp)}
          style={{
            background: "transparent",
            border: "none",
            color: showHelp ? "#6366F1" : "#94A3B8",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "4px",
            fontSize: "13px",
            fontWeight: 600,
          }}
        >
          <HelpOutlineRounded sx={{ fontSize: 16 }} />
          {showHelp ? "Hide Format" : "Format Guide"}
        </button>
      </Header>

      <PresetsWrapper>
        <PresetLabel>Presets:</PresetLabel>
        {presets.map((p) => (
          <PresetChip key={p.category} onClick={() => applyPreset(p)}>
            +#{p.category}
          </PresetChip>
        ))}
      </PresetsWrapper>

      {
        showHelp && (
          <ExampleFormat>
            {`#Legs
-Back Squat
-4 setsX12 reps
-60 kg
-15 min`}
          </ExampleFormat>
        )
      }

      <TextInput
        label="Workout Syntax"
        textArea
        rows={showHelp ? 6 : 9}
        placeholder={`Format:
#Category
-Exercise Name
-Sets setsX Reps reps
-Weight kg
-Duration min`}
        value={workout}
        handelChange={(e) => setWorkout(e.target.value)}
      />

      {
        workout && !validation.isValid && (
          <ValidationInfo>
            <strong>Notice:</strong> {validation.errors[0]}
          </ValidationInfo>
        )
      }

      {
        workout && validation.isValid && (
          <SuccessInfo>
            <CheckCircleOutlineRounded sx={{ fontSize: 16 }} />
            Valid format ready to log!
          </SuccessInfo>
        )
      }

      <Button
        text="Add Workout"
        onClick={() => addNewWorkout()}
        isLoading={buttonLoading}
        isDisabled={buttonLoading || !validation.isValid}
        full
      />
    </Card >
  );
};

export default AddWorkout;
