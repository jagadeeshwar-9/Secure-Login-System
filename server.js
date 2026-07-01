require("dotenv").config();

const express = require("express");
const session = require("express-session");
const helmet = require("helmet");

const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");

const app = express();

// Connect to MongoDB
connectDB();

// Security
app.use(helmet());

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,
    message: "Too many requests. Please try again later."
});

app.use(limiter);

// Middleware
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: "mySecretKey",
    resave: false,
    saveUninitialized: false
}));

// View Engine
app.set("view engine", "ejs");

// Routes
app.use("/", authRoutes);

// Home Route
app.get("/", (req, res) => {
    res.redirect("/login");
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});