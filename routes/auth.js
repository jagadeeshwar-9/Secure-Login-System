const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");
const isLoggedIn = require("../middleware/auth");

const router = express.Router();

// ================= REGISTER =================

// Show Register Page
router.get("/register", (req, res) => {
    res.render("register");
});

// Register User
router.post("/register", async (req, res) => {

    const { username, email, password } = req.body;

    // Input Validation
    if (!username || !email || !password) {
        return res.send("All fields are required.");
    }

    if (password.length < 6) {
        return res.send("Password must be at least 6 characters.");
    }

    try {

        // Check if email already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.send("Email already registered.");
        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create New User
        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.redirect("/login");

    } catch (err) {
        console.log(err);
        res.send("Registration Failed");
    }

});

// ================= LOGIN =================

// Show Login Page
router.get("/login", (req, res) => {
    res.render("login");
});

// Login User
router.post("/login", async (req, res) => {

    const { email, password } = req.body;

    // Input Validation
    if (!email || !password) {
        return res.send("Email and Password are required.");
    }

    try {

        const user = await User.findOne({ email });

        if (!user) {
            return res.send("User Not Found");
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.send("Invalid Password");
        }

        // Create Session
        req.session.user = user;

        res.redirect("/dashboard");

    } catch (err) {
        console.log(err);
        res.send("Login Failed");
    }

});

// ================= DASHBOARD =================

router.get("/dashboard", isLoggedIn, (req, res) => {
    res.render("dashboard");
});

// ================= LOGOUT =================

router.get("/logout", (req, res) => {
    req.session.destroy(() => {
        res.redirect("/login");
    });
});

module.exports = router;