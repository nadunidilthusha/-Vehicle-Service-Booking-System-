// models/SiteSettings.js – texts, photo and contact details of the customer website (one single document)
import mongoose from "mongoose";

const siteSchema = new mongoose.Schema(
  {
    key: { type: String, default: "main", unique: true },
    brandA: String, brandB: String,
    heroTitle: String, heroAccent: String, heroSub: String, heroBtn: String, heroImage: String,
    phone: String, email: String, address: String, hours: String,
    annOn: Boolean, annText: String,
  },
  { timestamps: true }
);

siteSchema.set("toJSON", {
  transform: (_doc, ret) => { delete ret.__v; delete ret._id; delete ret.key; delete ret.createdAt; delete ret.updatedAt; return ret; },
});

export default mongoose.model("SiteSettings", siteSchema);
