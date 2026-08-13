import React, { useState, useEffect } from "react";
import styled, { useTheme } from "styled-components";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Add,
  Delete,
  FastfoodOutlined,
  NavigateBefore,
  NavigateNext,
  LocalFireDepartmentRounded,
  FitnessCenterRounded,
  RiceBowlRounded,
  OpacityRounded,
} from "@mui/icons-material";
import {
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  IconButton,
} from "@mui/material";
import { useSelector } from "react-redux";
import {
  addNutritionItem,
  getNutritionItems,
  getNutritionSummary,
  deleteNutritionItem,
} from "../api";
import toast from "react-hot-toast";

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

const HeaderTitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
`;

const TitleText = styled.h1`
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

const FlexWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  @media (max-width: 600px) {
    gap: 16px;
  }
`;

const StatCard = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255, 255, 255, 0.08)"};
  border-radius: 20px;
  padding: 24px;
  flex: 1;
  min-width: 220px;
  box-shadow: ${({ theme }) => theme.shadow};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 32px rgba(99, 102, 241, 0.2);
  }
`;

const StatTextGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const StatTitle = styled.div`
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_secondary};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const StatValue = styled.div`
  font-size: 28px;
  font-weight: 800;
  color: ${({ theme }) => theme.text_primary};
  display: flex;
  align-items: baseline;
`;

const StatUnit = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_secondary};
  margin-left: 4px;
`;

const IconBadge = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: ${({ bg }) => bg || "rgba(99, 102, 241, 0.12)"};
  color: ${({ color }) => color || "#6366F1"};
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${({ color }) => color ? color + "30" : "rgba(99, 102, 241, 0.2)"};
`;

const Card = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255, 255, 255, 0.08)"};
  border-radius: 20px;
  padding: 24px;
  flex: 1 1 ${(props) => props.flexBasis || "300px"};
  min-height: ${(props) => props.height || "350px"};
  box-shadow: ${({ theme }) => theme.shadow};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (max-width: 768px) {
    flex: 1 1 100%;
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const CardTitle = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  letter-spacing: -0.3px;
`;

const DateControls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.input || "rgba(255,255,255,0.05)"};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,0.1)"};
  padding: 4px 10px;
  border-radius: 999px;
`;

const DateDisplay = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const MealItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: ${({ theme }) => theme.input || "rgba(255, 255, 255, 0.03)"};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255, 255, 255, 0.08)"};
  border-radius: 16px;
  margin-bottom: 12px;
  transition: all 0.2s ease;

  &:hover {
    transform: translateX(4px);
    border-color: ${({ theme }) => theme.primary + "40"};
  }
`;

const MealInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const MealName = styled.div`
  font-weight: 700;
  font-size: 16px;
  color: ${({ theme }) => theme.text_primary};
`;

const MealDetails = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const NutrientBadge = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  background-color: ${(props) => props.bg || "rgba(99, 102, 241, 0.12)"};
  color: ${(props) => props.color || "#6366F1"};
  border: 1px solid ${(props) => props.color ? props.color + "30" : "rgba(99, 102, 241, 0.2)"};
`;

const PrimaryBtn = styled.button`
  background: linear-gradient(135deg, ${({ theme }) => theme.primary} 0%, ${({ theme }) => theme.secondary} 100%);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 4px 14px rgba(99, 102, 241, 0.35);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(99, 102, 241, 0.5);
  }
`;

const EmptyState = styled.div`
  height: 100%;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.text_secondary};
  gap: 12px;
  padding: 30px;
`;

const PresetChipsWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
`;

const PresetChip = styled.button`
  background: ${({ theme }) => theme.input || "rgba(255, 255, 255, 0.05)"};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255, 255, 255, 0.1)"};
  color: ${({ theme }) => theme.text_primary};
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.primary + "20"};
    border-color: ${({ theme }) => theme.primary};
  }
`;

const Nutrition = () => {
  const theme = useTheme();
  const currentUser = useSelector((state) => state.user?.currentUser);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [nutritionItems, setNutritionItems] = useState([]);
  const [nutritionSummary, setNutritionSummary] = useState({
    today: {
      totalCalories: 0,
      totalProtein: 0,
      totalCarbs: 0,
      totalFat: 0,
    },
    weeklyData: [],
  });
  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [newItem, setNewItem] = useState({
    foodName: "",
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    date: new Date().toISOString().split("T")[0],
  });

  const presetFoods = [
    { foodName: "Protein Shake", calories: 250, protein: 30, carbs: 10, fat: 3 },
    { foodName: "Grilled Chicken & Rice", calories: 450, protein: 42, carbs: 48, fat: 8 },
    { foodName: "Oatmeal with Berries", calories: 320, protein: 12, carbs: 55, fat: 6 },
    { foodName: "Eggs & Whole Wheat Toast", calories: 350, protein: 22, carbs: 28, fat: 16 },
    { foodName: "Greek Yogurt Bowl", calories: 200, protein: 18, carbs: 22, fat: 2 },
  ];

  const formatDateForAPI = (date) => {
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  };

  const handleOpenModal = () => {
    const formattedDate = selectedDate.toISOString().split("T")[0];
    setNewItem({
      foodName: "",
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      date: formattedDate,
    });
    setOpenModal(true);
  };

  const selectPreset = (preset) => {
    setNewItem({
      ...newItem,
      ...preset,
    });
  };

  useEffect(() => {
    const loadNutritionData = async () => {
      if (!currentUser) return;

      setLoading(true);
      try {
        const token = localStorage.getItem("fittrack-app-token");

        const summaryResponse = await getNutritionSummary(token);
        setNutritionSummary(summaryResponse.data);

        const formattedDate = formatDateForAPI(selectedDate);
        const itemsResponse = await getNutritionItems(token, formattedDate);
        setNutritionItems(itemsResponse.data);
      } catch (error) {
        console.error("Error loading nutrition data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadNutritionData();
  }, [currentUser, selectedDate]);

  const handleAddItem = async () => {
    if (!newItem.foodName || newItem.calories <= 0) {
      toast.error("Please enter a food name and valid calories");
      return;
    }

    try {
      const token = localStorage.getItem("fittrack-app-token");
      await addNutritionItem(token, newItem);
      toast.success("Food item added!");
      setOpenModal(false);

      const formattedDate = formatDateForAPI(selectedDate);
      const itemsResponse = await getNutritionItems(token, formattedDate);
      setNutritionItems(itemsResponse.data);

      const summaryResponse = await getNutritionSummary(token);
      setNutritionSummary(summaryResponse.data);
    } catch (error) {
      console.error("Error adding food item:", error);
      toast.error("Failed to add food item. Please try again.");
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      const token = localStorage.getItem("fittrack-app-token");
      await deleteNutritionItem(token, itemId);
      toast.success("Food item removed!");

      const formattedDate = formatDateForAPI(selectedDate);
      const itemsResponse = await getNutritionItems(token, formattedDate);
      setNutritionItems(itemsResponse.data);

      const summaryResponse = await getNutritionSummary(token);
      setNutritionSummary(summaryResponse.data);
    } catch (error) {
      console.error("Error removing food item:", error);
      toast.error("Failed to remove food item. Please try again.");
    }
  };

  const navigateDate = (direction) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + direction);
    setSelectedDate(newDate);
  };

  const chartData =
    nutritionSummary.weeklyData?.map((day) => ({
      name: new Date(day.date).toLocaleDateString("en-US", {
        weekday: "short",
      }),
      calories: day.calories,
      protein: day.protein,
      carbs: day.carbs,
      fat: day.fat,
    })) || [];

  const pieData = nutritionSummary.today
    ? [
      {
        name: "Protein",
        value: nutritionSummary.today.totalProtein,
        color: "#10B981",
      },
      {
        name: "Carbs",
        value: nutritionSummary.today.totalCarbs,
        color: "#F59E0B",
      },
      {
        name: "Fat",
        value: nutritionSummary.today.totalFat,
        color: "#EC4899",
      },
    ].filter((item) => item.value > 0)
    : [];

  return (
    <Container className="animate-fade-in">
      <Wrapper>
        <HeaderTitleRow>
          <TitleText>Nutrition Tracker</TitleText>
          <PrimaryBtn onClick={handleOpenModal}>
            <Add sx={{ fontSize: 20 }} />
            Add Food Item
          </PrimaryBtn>
        </HeaderTitleRow>

        <FlexWrap>
          <StatCard>
            <StatTextGroup>
              <StatTitle>Daily Calories</StatTitle>
              <StatValue>
                {nutritionSummary.today?.totalCalories || 0}
                <StatUnit>kcal</StatUnit>
              </StatValue>
            </StatTextGroup>
            <IconBadge bg="rgba(245, 158, 11, 0.15)" color="#F59E0B">
              <LocalFireDepartmentRounded sx={{ fontSize: 26 }} />
            </IconBadge>
          </StatCard>

          <StatCard>
            <StatTextGroup>
              <StatTitle>Protein</StatTitle>
              <StatValue>
                {nutritionSummary.today?.totalProtein || 0}
                <StatUnit>g</StatUnit>
              </StatValue>
            </StatTextGroup>
            <IconBadge bg="rgba(16, 185, 129, 0.15)" color="#10B981">
              <FitnessCenterRounded sx={{ fontSize: 26 }} />
            </IconBadge>
          </StatCard>

          <StatCard>
            <StatTextGroup>
              <StatTitle>Carbohydrates</StatTitle>
              <StatValue>
                {nutritionSummary.today?.totalCarbs || 0}
                <StatUnit>g</StatUnit>
              </StatValue>
            </StatTextGroup>
            <IconBadge bg="rgba(99, 102, 241, 0.15)" color="#6366F1">
              <RiceBowlRounded sx={{ fontSize: 26 }} />
            </IconBadge>
          </StatCard>

          <StatCard>
            <StatTextGroup>
              <StatTitle>Healthy Fats</StatTitle>
              <StatValue>
                {nutritionSummary.today?.totalFat || 0}
                <StatUnit>g</StatUnit>
              </StatValue>
            </StatTextGroup>
            <IconBadge bg="rgba(236, 72, 153, 0.15)" color="#EC4899">
              <OpacityRounded sx={{ fontSize: 26 }} />
            </IconBadge>
          </StatCard>
        </FlexWrap>

        <FlexWrap>
          <Card flexBasis="60%">
            <CardHeader>
              <CardTitle>Weekly Nutrition Analytics</CardTitle>
            </CardHeader>
            {loading ? (
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}>
                <CircularProgress sx={{ color: "#6366F1" }} />
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                  <XAxis dataKey="name" stroke={theme.text_secondary} tick={{ fill: theme.text_secondary }} />
                  <YAxis stroke={theme.text_secondary} tick={{ fill: theme.text_secondary }} />
                  <RechartsTooltip contentStyle={{ backgroundColor: theme.card, borderRadius: "12px", border: `1px solid ${theme.border}` }} />
                  <Legend />
                  <Bar dataKey="calories" name="Calories (kcal)" fill="#6366F1" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="protein" name="Protein (g)" fill="#10B981" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="carbs" name="Carbs (g)" fill="#F59E0B" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="fat" name="Fat (g)" fill="#EC4899" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </Card>

          <Card flexBasis="35%">
            <CardHeader>
              <CardTitle>Macro Ratio</CardTitle>
            </CardHeader>
            {loading ? (
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}>
                <CircularProgress sx={{ color: "#6366F1" }} />
              </div>
            ) : pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value) => `${value}g`} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState>
                <FastfoodOutlined sx={{ fontSize: 44, opacity: 0.4 }} />
                <div>No macro data logged for today</div>
              </EmptyState>
            )}
          </Card>
        </FlexWrap>

        <Card flexBasis="100%" height="auto">
          <CardHeader>
            <CardTitle>
              {selectedDate.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })} Meals
            </CardTitle>
            <DateControls>
              <IconButton size="small" onClick={() => navigateDate(-1)}>
                <NavigateBefore sx={{ color: theme.text_primary }} />
              </IconButton>
              <DateDisplay>
                {selectedDate.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </DateDisplay>
              <IconButton size="small" onClick={() => navigateDate(1)}>
                <NavigateNext sx={{ color: theme.text_primary }} />
              </IconButton>
            </DateControls>
          </CardHeader>

          {loading ? (
            <div style={{ display: "flex", justifyContent: "center", padding: "40px" }}>
              <CircularProgress sx={{ color: "#6366F1" }} />
            </div>
          ) : nutritionItems.length > 0 ? (
            <div>
              {nutritionItems.map((item) => (
                <MealItem key={item._id}>
                  <MealInfo>
                    <MealName>{item.foodName}</MealName>
                    <MealDetails>
                      <NutrientBadge bg="rgba(99, 102, 241, 0.15)" color="#6366F1">
                        {item.calories} kcal
                      </NutrientBadge>
                      <NutrientBadge bg="rgba(16, 185, 129, 0.15)" color="#10B981">
                        {item.protein}g protein
                      </NutrientBadge>
                      <NutrientBadge bg="rgba(245, 158, 11, 0.15)" color="#F59E0B">
                        {item.carbs}g carbs
                      </NutrientBadge>
                      <NutrientBadge bg="rgba(236, 72, 153, 0.15)" color="#EC4899">
                        {item.fat}g fat
                      </NutrientBadge>
                    </MealDetails>
                  </MealInfo>
                  <IconButton
                    size="small"
                    onClick={() => handleRemoveItem(item._id)}
                    sx={{ color: "#EF4444", "&:hover": { background: "rgba(239, 68, 68, 0.1)" } }}
                  >
                    <Delete fontSize="small" />
                  </IconButton>
                </MealItem>
              ))}
            </div>
          ) : (
            <EmptyState>
              <FastfoodOutlined sx={{ fontSize: 48, opacity: 0.4 }} />
              <div style={{ fontWeight: 600 }}>No meal items recorded for this date</div>
              <PrimaryBtn style={{ marginTop: "8px" }} onClick={handleOpenModal}>
                <Add sx={{ fontSize: 18 }} />
                Add Meal
              </PrimaryBtn>
            </EmptyState>
          )}
        </Card>

        {/* Add Food Modal */}
        <Dialog
          open={openModal}
          onClose={() => setOpenModal(false)}
          fullWidth
          maxWidth="sm"
          PaperProps={{
            style: {
              background: theme.card,
              color: theme.text_primary,
              borderRadius: "20px",
              border: `1px solid ${theme.border || "rgba(255,255,255,0.1)"}`,
              backdropFilter: "blur(20px)",
            },
          }}
        >
          <DialogTitle style={{ fontWeight: 700, fontSize: "20px" }}>Log Food Item</DialogTitle>
          <DialogContent>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "12px" }}>
              <div>
                <span style={{ fontSize: "12px", fontWeight: 600, color: theme.text_secondary }}>Quick Presets:</span>
                <PresetChipsWrapper>
                  {presetFoods.map((preset) => (
                    <PresetChip key={preset.foodName} onClick={() => selectPreset(preset)}>
                      +{preset.foodName}
                    </PresetChip>
                  ))}
                </PresetChipsWrapper>
              </div>

              <TextField
                label="Food Name"
                value={newItem.foodName}
                onChange={(e) => setNewItem({ ...newItem, foodName: e.target.value })}
                fullWidth
                variant="outlined"
                placeholder="e.g. Grilled Chicken Breast"
                InputLabelProps={{ style: { color: theme.text_secondary } }}
                InputProps={{ style: { color: theme.text_primary } }}
              />
              <TextField
                label="Calories (kcal)"
                type="number"
                value={newItem.calories}
                onChange={(e) => setNewItem({ ...newItem, calories: Number(e.target.value) })}
                fullWidth
                variant="outlined"
                InputLabelProps={{ style: { color: theme.text_secondary } }}
                InputProps={{ style: { color: theme.text_primary } }}
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
                <TextField
                  label="Protein (g)"
                  type="number"
                  value={newItem.protein}
                  onChange={(e) => setNewItem({ ...newItem, protein: Number(e.target.value) })}
                  variant="outlined"
                  InputLabelProps={{ style: { color: theme.text_secondary } }}
                  InputProps={{ style: { color: theme.text_primary } }}
                />
                <TextField
                  label="Carbs (g)"
                  type="number"
                  value={newItem.carbs}
                  onChange={(e) => setNewItem({ ...newItem, carbs: Number(e.target.value) })}
                  variant="outlined"
                  InputLabelProps={{ style: { color: theme.text_secondary } }}
                  InputProps={{ style: { color: theme.text_primary } }}
                />
                <TextField
                  label="Fat (g)"
                  type="number"
                  value={newItem.fat}
                  onChange={(e) => setNewItem({ ...newItem, fat: Number(e.target.value) })}
                  variant="outlined"
                  InputLabelProps={{ style: { color: theme.text_secondary } }}
                  InputProps={{ style: { color: theme.text_primary } }}
                />
              </div>
              <TextField
                label="Date"
                type="date"
                value={newItem.date}
                onChange={(e) => setNewItem({ ...newItem, date: e.target.value })}
                fullWidth
                variant="outlined"
                InputLabelProps={{ shrink: true, style: { color: theme.text_secondary } }}
                InputProps={{ style: { color: theme.text_primary } }}
              />
            </div>
          </DialogContent>
          <DialogActions style={{ padding: "20px 24px" }}>
            <Button onClick={() => setOpenModal(false)} style={{ color: theme.text_secondary }}>
              Cancel
            </Button>
            <PrimaryBtn onClick={handleAddItem} disabled={!newItem.foodName || newItem.calories <= 0}>
              Save Food
            </PrimaryBtn>
          </DialogActions>
        </Dialog>
      </Wrapper>
    </Container>
  );
};

export default Nutrition;
