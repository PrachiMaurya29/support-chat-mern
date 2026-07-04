// This middleware checks if a request has a valid JWT token
// It protects routes that should only be accessed by logged-in users

const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  // Get the token from the Authorization header
  // The header looks like: "Bearer <token>"
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer")) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    // Extract just the token part (remove "Bearer ")
    const token = authHeader.split(" ")[1];

    // Verify the token using our secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the decoded user info to the request object
    // so the next function (controller) can use it
    req.user = decoded;

    // Move on to the next function (the actual route controller)
    next();
  } catch (error) {
    res.status(401).json({ message: "Not authorized, token failed" });
  }
};

module.exports = protect;
