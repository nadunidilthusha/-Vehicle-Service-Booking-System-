// models/ServiceCategory.js – a service customers can choose (Oil change, Brake service ...)
import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    nameKey: { type: String, unique: true, index: true }, // lower-case name, so "Oil change" and "oil change" count as the same
    description: { type: String, default: "", trim: true, maxlength: 300 },
    duration: { type: String, default: "", trim: true, maxlength: 40 },
  },
  { timestamps: true }
);

serviceSchema.pre("validate", function setKey(next) {
  if (this.name) this.nameKey = this.name.trim().toLowerCase();
  next();
});

serviceSchema.set("toJSON", {
  transform: (_doc, ret) => { delete ret.__v; delete ret.nameKey; return ret; },
});

export default mongoose.model("ServiceCategory", serviceSchema);
