// controllers/authController.js – admin login
import User from "../models/User.js";
import { signToken } from "../middleware/auth.js";
import { HttpError } from "../utils/httpError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validateLogin, assertValid } from "../utils/validators.js";

const publicUser = (u) => ({ id: u._id.toString(), username: u.username, role: u.role });

// POST /api/auth/login   { username, password }  ->  { token, user }
export const login = asyncHandler(async (req, res) => {
  const { errors, values } = validateLogin(req.body);
  assertValid(errors, HttpError);

  const user = await User.findOne({ username: values.username.toLowerCase() }).select("+password");
  // same message for "no such user" and "wrong password" so nobody can guess usernames
  if (!user || !(await user.comparePassword(values.password))) {
    throw new HttpError(401, "Invalid username or password. Please try again.");
  }
  res.json({ token: signToken(user), user: publicUser(user) });
});

// GET /api/auth/me  ->  { user }
export const me = asyncHandler(async (req, res) => {
  res.json({ user: publicUser(req.user) });
});

// PUT /api/auth/password   { currentPassword, newPassword }
export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (typeof newPassword !== "string" || newPassword.length < 8) throw new HttpError(400, "The new password must be at least 8 characters.");
  const user = await User.findById(req.user._id).select("+password");
  if (!(await user.comparePassword(String(currentPassword || "")))) throw new HttpError(400, "The current password is not correct.");
  user.password = newPassword;
  await user.save();
  res.json({ message: "Password updated." });
});
