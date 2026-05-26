const jwt = require("jsonwebtoken");

const SECRET = process.env.SECRET;

const auth = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: "Không có token" });
  }
  try {
    const decode = jwt.verify(token, SECRET);
    req.user = decode;
    next();
  } catch (err) {
    return res.status(403).json({ message: "token không hợp lệ" });
  }
};

module.exports = auth;