const User = require("../models/User");

async function ensureAdmin() {
  const email = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = String(process.env.ADMIN_NAME || "Laxmi Construction Admin").trim();

  if (!email || !password) {
    console.log("Admin seed skipped: ADMIN_EMAIL or ADMIN_PASSWORD missing.");
    return;
  }

  const existing = await User.findOne({ email }).select("+password");

  if (existing) {
    let changed = false;
    if (existing.name !== name) { existing.name = name; changed = true; }
    if (existing.role !== "admin") { existing.role = "admin"; changed = true; }
    if (existing.status !== "active") { existing.status = "active"; changed = true; }
    if (!existing.emailVerified) { existing.emailVerified = true; changed = true; }
    if (!(await existing.comparePassword(password))) { existing.password = password; changed = true; }

    if (changed) {
      await existing.save();
      console.log(`Admin account synchronized from environment: ${email}`);
    } else {
      console.log(`Admin account ready: ${email}`);
    }
    return;
  }

  await User.create({
    name,
    email,
    password,
    phone: "",
    role: "admin",
    status: "active",
    emailVerified: true
  });

  console.log(`Admin account created: ${email}`);
}

module.exports = { ensureAdmin };
