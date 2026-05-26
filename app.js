require("dotenv").config();

const express = require("express");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoute");
const taskRoutes = require("./routes/taskRoute");
const profileRoutes = require("./routes/profileRoute");
const swaggerUi = require("swagger-ui-express");

const swaggerSpec = require("./swagger/swagger");

const app = express();

app.use(express.json());

connectDB();

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/auth", authRoutes);

app.use("/profile", profileRoutes);

app.use("/tasks", taskRoutes);

if (process.env.NODE_ENV !== "production") {
  app.listen(5000, () => {
    console.log("connected");
  });
}
module.exports = app;
