const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const SECRET = process.env.SECRET;
const REFRESH_SECRET = process.env.REFRESH_SECRET;

const register = async (req, res) => {
  try {
    const { user_name, password } = req.body;

    const existed = await User.findOne({ user_name });
    if (existed) {
      return res.status(400).json({ message: "User đã tồn tại" });
    }
    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      user_name,
      password: hashed,
    });
    res.json(user);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
const login = async (req, res) => {
  try {
    const { user_name, password } = req.body;

    const user = await User.findOne({ user_name });
    if (!user) {
      return res.status(400).json({ message: "User không tồn tại" });
    }
    const confirm = await bcrypt.compare(password, user.password);
    if (!confirm) {
      return res.status(400).json({ message: "sai mật khẩu" });
    }
    const accessToken = jwt.sign(
      {
        id: user._id,
      },
      SECRET,
      { expiresIn: "15m" },
    );
    const refreshToken = jwt.sign({ id: user._id }, REFRESH_SECRET, {
      expiresIn: "7d",
    });
    user.refreshToken = refreshToken;
    await user.save();
    res.json({
      accessToken,
      refreshToken,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const refresh = async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(400).json({ message: "Không có refresh token" });
  }
  try {
    const decode = jwt.verify(refreshToken, REFRESH_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || user.refreshToken !== refreshToken) {
      return res.status(400).json({
        message: "Token không hợp lệ",
      });
    }

    const newAccessToken = jwt.sign(
      {
        id: user._id,
      },
      secret,
      {
        expiresIn: "15m",
      },
    );

    res.json({
      accessToken: newAccessToken,
    });
  } catch (err) {
    res.status(403).json({
      message: "Refresh token hết hạn",
    });
  }
};
module.exports = {
  register,
  login,
  refresh,
};
