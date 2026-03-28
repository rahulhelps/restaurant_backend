// const jwt = require("jsonwebtoken");

// const authMiddleware = (req, res, next) => {

//   const token = req.headers.authorization;

//   if (!token) {
//     return res.status(401).json({
//       message: "Access denied. No token provided"
//     });
//   }

//   try {

//     const verified = jwt.verify(token, "secretkey");

//     req.user = verified;

//     next();

//   } catch (error) {

//     res.status(400).json({
//       message: "Invalid token"
//     });

//   }

// };

// module.exports = authMiddleware;


const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      message: "Access denied. No token provided"
    });
  }

  // 🔥 এই অংশটুকু যোগ করো - Bearer সরিয়ে নেওয়া
  if (token.startsWith("Bearer ")) {
    token = token.slice(7).trim();   // "Bearer " সরিয়ে শুধু token রাখো
  }

  try {
    const verified = jwt.verify(token, "secretkey");   // তোমার secret key

    req.user = verified;
    next();

  } catch (error) {
    console.error("JWT Error:", error.message);
    res.status(400).json({
      message: "Invalid token"
    });
  }
};

module.exports = authMiddleware;