// What we send to the frontend about a user (never the password)
const userPayload = (u) => ({
  id: u._id,
  name: u.name,
  email: u.email,
  role: u.role,
  preferences: u.preferences,
});

export default userPayload;