const authService = require("../services/auth.service");

async function register(request, response, next) {
  try {
    const { name, email, password, program, yearOfStudy } = request.body || {};
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return response.status(400).json({ error: "Name must be at least 2 characters." });
    }
    if (!email || typeof email !== "string" || !email.includes("@")) {
      return response.status(400).json({ error: "Valid email is required." });
    }
    if (!password || typeof password !== "string" || password.length < 6) {
      return response
        .status(400)
        .json({ error: "Password must be at least 6 characters." });
    }

    const result = await authService.register({
      name,
      email,
      password,
      program,
      yearOfStudy,
    });
    return response.status(201).json(result);
  } catch (error) {
    if (error.statusCode) {
      return response.status(error.statusCode).json({ error: error.message });
    }
    return next(error);
  }
}

async function login(request, response, next) {
  try {
    const { email, password } = request.body || {};
    if (!email || !password) {
      return response.status(400).json({ error: "Email and password are required." });
    }
    const result = await authService.login({ email, password });
    return response.json(result);
  } catch (error) {
    if (error.statusCode) {
      return response.status(error.statusCode).json({ error: error.message });
    }
    return next(error);
  }
}

async function me(request, response, next) {
  try {
    const user = await authService.getProfile(request.user.userId);
    if (!user) {
      return response.status(404).json({ error: "User not found." });
    }
    return response.json({ user });
  } catch (error) {
    return next(error);
  }
}

async function updateProfile(request, response, next) {
  try {
    const { name, program, yearOfStudy } = request.body || {};
    const user = await authService.updateProfile(request.user.userId, {
      name,
      program,
      yearOfStudy,
    });
    if (!user) {
      return response.status(404).json({ error: "User not found." });
    }
    return response.json({ user });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  register,
  login,
  me,
  updateProfile,
};
