// models/User.js – admin accounts (passwords are stored as bcrypt hashes)
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true, lowercase: true, minlength: 3, maxlength: 40 },
    password: { type: String, required: true, minlength: 6, select: false }, // never returned by default
    role: { type: String, enum: ["admin"], default: "admin" },
  },
  { timestamps: true }
);

// hash the password whenever it is new or changed
userSchema.pre("save", async function hashPassword(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  return next();
});

userSchema.methods.comparePassword = function comparePassword(plain) {
  return bcrypt.compare(plain, this.password);
};

userSchema.set("toJSON", {
  transform: (_doc, ret) => { delete ret.password; delete ret.__v; return ret; },
});

export default mongoose.model("User", userSchema);
