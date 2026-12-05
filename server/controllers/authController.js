import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import userPayload from "../utils/userPayload.js";

const fail = (res, err) =>
  res.status(err.name === "ValidationError" ? 400 : 500).json({ message: err.message });

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(409).json({ message: "Email already registered" });

    const user = await User.create({ name, email, password });
    res.status(201).json({ token: generateToken(user._id), user: userPayload(user) });
  } catch (err) {
    fail(res, err);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Wrong email or password" });
    }
    res.json({ token: generateToken(user._id), user: userPayload(user) });
  } catch (err) {
    fail(res, err);
  }
};

export const getMe = (req, res) => {
  res.json({ user: userPayload(req.user) });
};