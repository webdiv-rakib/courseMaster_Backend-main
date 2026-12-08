// controller for authentication routes

const authService = require("../services/auth.service");

const register = async (req, res) => {
  try {
    const data = await authService.register(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// const login = async (req, res) => {
//   try {
//     const data = await authService.login(req.body);
//     res.json(data);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// };


const login = async (req, res) => {
  try {
    const data = await authService.login(req.body);
    res.cookie("token", data.token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.json(data);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const me = async (req, res) => {
  try {
    const user = await authService.getMe(req.user.id);
    res.json(user);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

const logout = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  res.json({ message: "Logged out successfully" });
};

module.exports = { register, login, me, logout };

