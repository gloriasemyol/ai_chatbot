// Checks signup/login data before it reaches the database
const isEmail = (v) => typeof v === "string" && /^\S+@\S+\.\S+$/.test(v);

export const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;
  if (typeof name !== "string" || name.trim().length < 2 || name.length > 50) {
    return res.status(400).json({ message: "Name must be 2 to 50 characters" });
  }
  if (!isEmail(email)) return res.status(400).json({ message: "Please enter a valid email" });
  if (typeof password !== "string" || password.length < 6 || password.length > 100) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }
  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  // typeof checks also block "NoSQL injection" tricks
  if (!isEmail(email) || typeof password !== "string") {
    return res.status(400).json({ message: "Please enter a valid email and password" });
  }
  next();
};