import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import authRouter from "./routes/authRoutes.js";
import userRouter from "./routes/userRoutes.js";

const app = express();
const port = process.env.PORT || 5000;

/* MIDDLEWARES */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
  origin: true,
  credentials: true,
}));

/* DB */
connectDB();

/* ROUTES */
app.get("/", (req, res) => {
  res.send("API working");
});

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);

/* SERVER */
app.listen(port, () => {
  console.log(`Server is started on PORT ${port}`);
});
