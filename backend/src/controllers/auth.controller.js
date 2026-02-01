import User from "../models/User.js";
import argon2 from "argon2";
import { generateAccessToken, generateRefreshToken } from "../utils/token.js";

export const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const hash = await argon2.hash(password);

    const user = await User.create({
      name,
      email,
      password: hash,
      role
    });

    res.status(201).json({ success: true });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const valid = await argon2.verify(user.password, password);
    if (!valid) return res.status(400).json({ message: "Invalid credentials" });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshToken = refreshToken;
    await user.save();

    res
      .cookie("accessToken", accessToken, {
        httpOnly: true,
        sameSite: "strict"
      })
      .cookie("refreshToken", refreshToken, {
        httpOnly: true,
        sameSite: "strict"
      })
      .json({
        success: true,
        role: user.role
      });
  } catch (err) {
    next(err);
  }
};

export const logout = async (req, res) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");
  res.json({ success: true });
};
