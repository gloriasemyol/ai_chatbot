import jwt from "jsonwebtoken";

// A token is a login ticket that expires in 7 days
const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export default generateToken;