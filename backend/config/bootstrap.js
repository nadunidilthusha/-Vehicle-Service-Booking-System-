// config/bootstrap.js – makes sure the first admin account and the default services exist
import User from "../models/User.js";
import ServiceCategory from "../models/ServiceCategory.js";
import { DEFAULT_SERVICES } from "./defaults.js";
import { env } from "./env.js";

export async function ensureDefaults() {
  if ((await User.countDocuments()) === 0) {
    await User.create({ username: env.adminUsername, password: env.adminPassword, role: "admin" });
    console.log(`✔ First admin account created: "${env.adminUsername}" (change the password after your first login)`);
  }
  if ((await ServiceCategory.countDocuments()) === 0) {
    for (const s of DEFAULT_SERVICES) await ServiceCategory.create(s);
    console.log(`✔ ${DEFAULT_SERVICES.length} default service categories created`);
  }
}
