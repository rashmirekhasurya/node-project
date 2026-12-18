
require("dotenv").config();

const express = require("express");
const path = require("path");
const employeeRoutes = require("./routes/employeeRoutes");
const departmentRoutes = require("./routes/departmentRoutes");

const connectDB = require("./config/database");

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/employees", employeeRoutes);
app.use("/api/departments", departmentRoutes);
// EJS configuration
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));

// Static files
app.use(express.static(path.join(__dirname, "../public")));

// Homepage
app.get("/", (req, res) => {
    res.render("index", {
        username: "Developer"
    });
});

// Health API
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Backend API is working"
    });
});

// Connect DB and start server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
};

startServer();
