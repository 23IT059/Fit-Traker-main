import express from "express";
import * as dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import UserRoutes from "./routes/User.js";
import NutritionRoute from "./routes/nutrition.js";
import morgan from "morgan";
import { MongoMemoryServer } from "mongodb-memory-server";

dotenv.config();

const app = express();
app.use(cors());
app.use(morgan("dev"));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true })); // for form data

app.use("/api/user", UserRoutes);
app.use("/api/nutrition", NutritionRoute);
// error handler
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Something went wrong";
  return res.status(status).json({
    success: false,
    status,
    message,
  });
});

app.get("/", async (req, res) => {
  res.status(200).json({
    message: "Hello developers from GFG",
  });
});

const connectDB = async () => {
  try {
    if (process.env.MONGODB_URL) {
      try {
        await mongoose.connect(process.env.MONGODB_URL, { serverSelectionTimeoutMS: 3000 });
        console.log("Connected to Mongo DB");
        return;
      } catch (err) {
        console.log("Could not connect to process.env.MONGODB_URL, falling back to MongoMemoryServer...");
      }
    }
    const mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);
    console.log(`Connected to In-Memory MongoDB at ${mongoUri}`);
  } catch (err) {
    console.error("failed to connect with mongo");
    console.error(err);
    process.exit(1);
  }
};

const startServer = async () => {
  try {
    await connectDB();
    app.listen(8080, () => console.log("Server started on port 8080"));
  } catch (error) {
    console.log(error);
  }
};

startServer();

