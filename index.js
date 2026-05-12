import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.js";
import departmentRouter from "./routes/department.js";
import employeeRouter from "./routes/employee.js";
import salaryRouter from "./routes/salary.js";
import leaveRouter from "./routes/leave.js";
import settingRouter from "./routes/setting.js";
import attendanceRouter from "./routes/attendance.js";
import dashboardRouter from "./routes/dashboard.js";
import connectToDatabase from "./db/db.js";

const app = express();

connectToDatabase();

// middlewares
app.use(cors());


// app.use(
//   cors({
//     origin: "http://localhost:5173",
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   }),
//);
// app.use(
//   cors({
//     origin: "https://ems-frontend-ten-rouge.vercel.app",
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     credentials:true
//   }),
// );
app.use(express.json());
app.use(express.static("public/uploads"));

// debug middleware
app.use((req, res, next) => {
  console.log(`🔥 Request: ${req.method} ${req.url}`);
  next();
});
// Health Check
app.get("/", (req, res) => {
  res.status(200).json({ message: "Server is running successfully!" });
});
app.get("/api/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is connected!",
    timestamp: new Date().toISOString(),
  });
});
// Routers
app.use("/api/auth", authRouter);
app.use("/api/department", departmentRouter);
app.use("/api/employee", employeeRouter);
app.use("/api/salary", salaryRouter);
app.use("/api/leave", leaveRouter);
app.use("/api/setting", settingRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/attendance", attendanceRouter);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});


export default app;