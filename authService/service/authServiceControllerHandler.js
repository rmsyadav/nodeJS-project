const jwt = require('jsonwebtoken');
const SECRET_KEY = "your_secret_key";

// ----------------------
// Generate Token
// ----------------------
const generateToken = (req, res) => {
  try {
    const payload = req.body;

    // Validate payload
    if (!payload || Object.keys(payload).length === 0) {
      return res.status(400).json({
        status: false,
        data: null,
        message: "Payload is required to generate token"
      });
    }

    const token = jwt.sign(payload, SECRET_KEY, {
      algorithm: "HS256",
      expiresIn: "1h"
    });

    return res.status(200).json({
      status: true,
      data: token,
      message: "Token generated successfully!"
    });

  } catch (error) {
    console.error("Token generation error:", error);
    return res.status(500).json({
      status: false,
      data: null,
      message: "Something went wrong while generating token"
    });
  }
};


// ----------------------
// Verify Token
// ----------------------
const verifyToken = (req, res) => {
  try {
    // Validate Authorization header
    if (!req.headers.authorization) {
      return res.status(401).json({
        status: false,
        data: null,
        message: "Authorization header missing"
      });
    }

    const authHeader = req.headers.authorization;
    const parts = authHeader.split(" ");

    if (parts.length !== 2 || parts[0] !== "Bearer") {
      return res.status(401).json({
        status: false,
        data: null,
        message: "Invalid Authorization format. Use 'Bearer <token>'"
      });
    }

    const token = parts[1];

    // Verify JWT
    jwt.verify(token, SECRET_KEY, { algorithm: 'HS256' }, (err, decoded) => {
      if (err) {
        return res.status(401).json({
          status: false,
          data: null,
          message: "Invalid or expired token"
        });
      }

      return res.status(200).json({
        status: true,
        data: decoded,
        message: "Authorized user!"
      });
    });

  } catch (error) {
    console.error("Token verification error:", error);
    return res.status(500).json({
      status: false,
      data: null,
      message: "Something went wrong while verifying token"
    });
  }
};


module.exports = {
  generateToken,
  verifyToken
};
