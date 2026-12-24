const express = require("express");
const bcrypt = require("bcryptjs");
const { issue } = require("../token");
const router = express.Router();
const User = require("../models/User");
const fetchUser = require("../middleware/fetchUser");
const { body, validationResult } = require("express-validator");

// Create a new user
router.post(
  "/createuser",
  [
    body("name").not().isEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Please enter a valid email"),
    body("password")
      .isLength({ min: 5 })
      .withMessage("Please enter a password with at least 5 characters"),
  ],
  async (req, res) => {
    let success = false;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success, errors: errors.array().map(({ msg }) => ({ msg })) });
    }
    try {
      let user = await User.findOne({ email: req.body.email });
      if (user) {
        return res
          .status(400)
          .json({ errors: [{ success, msg: "User already exists" }] });
      }
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(req.body.password, salt);
      user = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: hashedPassword,
      });
      const authToken = issue(user.id);
      success = true;
      res.json({
        success,
        user: { id: user.id, name: user.name, email: user.email },
        authToken,
        token: authToken,
      });
    } catch (err) {
      console.error("Account operation failed");
      res.status(500).json({ success: false, message: "Server Error" });
    }
  }
);

//Authenticate user
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Please enter a valid email"),
    body("password")
      .isLength({ min: 5 })
      .withMessage("Please enter a password with at least 5 characters"),
  ],
  async (req, res) => {
    let success = false;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array().map(({ msg }) => ({ msg })) });
    }
    try {
      const { email, password } = req.body;
      let user = await User.findOne({ email: email });
      if (!user) {
        return res
          .status(400)
          .json({ errors: [{ msg: "Invalid Credentials" }] });
      }
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res
          .status(400)
          .json({ errors: [{ msg: "Invalid Credentials" }] });
      }
      const authToken = issue(user.id);
      success = true;
      res.json({ success, authToken });
    } catch (err) {
      console.error("Account operation failed");
      res.status(500).json({ success: false, message: "Server Error" });
    }
  }
);

// Get user profile
router.post("/profile", fetchUser, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.send(user);
  } catch (err) {
    console.error("Account operation failed");
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

module.exports = router;
