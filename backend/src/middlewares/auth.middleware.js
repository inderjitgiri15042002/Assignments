const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
async function authUserMiddleware(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Please login first",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log(decoded);

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    console.log(user);

    req.user = user;

    next();
  } catch (err) {
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

module.exports = { authUserMiddleware };
