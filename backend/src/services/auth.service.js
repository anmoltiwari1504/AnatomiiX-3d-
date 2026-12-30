const mongoose = require("mongoose");
const User = require("../models/User.model");
const { hashPassword, verifyPassword, signToken } = require("../utils/auth");

const memoryUsersById = new Map();
const memoryUsersByEmail = new Map();

function isMongoReady() {
  return mongoose.connection.readyState === 1;
}

function sanitizeUser(user) {
  return {
    userId: String(user._id || user.userId),
    name: user.name,
    email: user.email,
    role: user.role || "student",
    program: user.program || "BPT / Physiotherapy",
    yearOfStudy: user.yearOfStudy || "1st Year",
    active: user.active !== false,
    createdAt: user.createdAt,
  };
}

async function register({ name, email, password, program, yearOfStudy }) {
  const normalizedEmail = String(email).trim().toLowerCase();
  const passwordHash = hashPassword(password);

  if (isMongoReady()) {
    const existing = await User.findOne({ email: normalizedEmail }).lean();
    if (existing) {
      const err = new Error("An account with this email already exists.");
      err.statusCode = 409;
      throw err;
    }

    const created = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      role: "student",
      program: program || "BPT / Physiotherapy",
      yearOfStudy: yearOfStudy || "1st Year",
    });

    const user = sanitizeUser(created);
    const token = signToken({
      sub: user.userId,
      email: user.email,
      role: user.role,
      name: user.name,
    });
    return { user, token };
  }

  if (memoryUsersByEmail.has(normalizedEmail)) {
    const err = new Error("An account with this email already exists.");
    err.statusCode = 409;
    throw err;
  }

  const userId = `usr-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const record = {
    userId,
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    role: "student",
    program: program || "BPT / Physiotherapy",
    yearOfStudy: yearOfStudy || "1st Year",
    active: true,
    createdAt: new Date(),
  };

  memoryUsersById.set(userId, record);
  memoryUsersByEmail.set(normalizedEmail, record);

  const user = sanitizeUser(record);
  const token = signToken({
    sub: user.userId,
    email: user.email,
    role: user.role,
    name: user.name,
  });
  return { user, token };
}

async function login({ email, password }) {
  const normalizedEmail = String(email).trim().toLowerCase();

  let record;
  if (isMongoReady()) {
    record = await User.findOne({ email: normalizedEmail }).lean();
  } else {
    record = memoryUsersByEmail.get(normalizedEmail);
  }

  if (!record || !verifyPassword(password, record.passwordHash)) {
    const err = new Error("Invalid email or password.");
    err.statusCode = 401;
    throw err;
  }

  if (record.active === false) {
    const err = new Error("This account has been deactivated.");
    err.statusCode = 403;
    throw err;
  }

  const user = sanitizeUser(record);
  const token = signToken({
    sub: user.userId,
    email: user.email,
    role: user.role,
    name: user.name,
  });
  return { user, token };
}

async function getProfile(userId) {
  let record;
  if (isMongoReady()) {
    record = await User.findById(userId).lean();
  } else {
    record = memoryUsersById.get(userId);
  }
  if (!record) return null;
  return sanitizeUser(record);
}

async function updateProfile(userId, { name, program, yearOfStudy }) {
  const updates = {};
  if (name && name.trim()) updates.name = name.trim();
  if (program && program.trim()) updates.program = program.trim();
  if (yearOfStudy && yearOfStudy.trim()) updates.yearOfStudy = yearOfStudy.trim();

  if (isMongoReady()) {
    const updated = await User.findByIdAndUpdate(
      userId,
      { $set: updates },
      { new: true }
    ).lean();
    return updated ? sanitizeUser(updated) : null;
  }

  const existing = memoryUsersById.get(userId);
  if (!existing) return null;
  Object.assign(existing, updates);
  return sanitizeUser(existing);
}

function getAllMemoryUsers() {
  return Array.from(memoryUsersById.values()).map(sanitizeUser);
}

async function ensureConfiguredAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) return null;

  const passwordHash = hashPassword(adminPassword);

  if (isMongoReady()) {
    const existing = await User.findOne({ email: adminEmail });
    if (!existing) {
      const created = await User.create({
        name: "AnatomiX Admin",
        email: adminEmail,
        passwordHash,
        role: "admin",
        program: "Administration",
        yearOfStudy: "Staff",
      });
      return sanitizeUser(created);
    }
    return sanitizeUser(existing);
  }

  if (!memoryUsersByEmail.has(adminEmail)) {
    const userId = "usr-admin-configured";
    const record = {
      userId,
      name: "AnatomiX Admin",
      email: adminEmail,
      passwordHash,
      role: "admin",
      program: "Administration",
      yearOfStudy: "Staff",
      active: true,
      createdAt: new Date(),
    };
    memoryUsersById.set(userId, record);
    memoryUsersByEmail.set(adminEmail, record);
    return sanitizeUser(record);
  }
  return sanitizeUser(memoryUsersByEmail.get(adminEmail));
}

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  getAllMemoryUsers,
  ensureConfiguredAdmin,
  memoryUsersById,
  memoryUsersByEmail,
};
