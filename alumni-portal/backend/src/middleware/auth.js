const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ── Verify JWT and attach user to req
exports.protect = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ success: false, message: "Not authenticated. Please log in." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || !user.isActive) {
      return res.status(401).json({ success: false, message: "User not found or deactivated." });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid or expired token." });
  }
};

// ── Role guard — usage: restrictTo("admin") or restrictTo("admin","alumni")
exports.restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required role: ${roles.join(" or ")}.`,
      });
    }
    next();
  };
};

// ── Must be approved (for alumni-only actions)
exports.mustBeApproved = (req, res, next) => {
  if (req.user.role === "alumni" && !req.user.isApproved) {
    return res.status(403).json({
      success: false,
      message: "Your account is pending admin approval.",
    });
  }
  next();
};
