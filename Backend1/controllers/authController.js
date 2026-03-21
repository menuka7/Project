import User from "../models/userModel.js";
import jwt from "jsonwebtoken";

// REGISTER
export const register = async (req, res) => {
  const result = useSelector(selector());
  try {
    const { name, email, password, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create user (model pre-save hook will hash password)
    const user = await User.create({ name, email, password, role });

    // Respond with user (without password)
    const { password: pw, ...userData } = user.toObject();
    res.status(201).json({ user: userData });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("LOGIN EMAIL:", `"${email}"`);
    console.log("LOGIN PASSWORD:", `"${password}"`);

    // Find user
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    // Check password using model method
    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    // Create JWT
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Respond with token + user (without password)
    const { password: pw, ...userData } = user.toObject();
    res.json({ token, user: userData });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
