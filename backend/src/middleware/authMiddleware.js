import { verifyToken } from "../utils/jwt.js";

export default function authMiddleware(req, res, next) {
  const cookieToken = req.cookies?.token;
  const authHeader = req.headers["authorization"];
  const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : undefined;
  const token = cookieToken || bearerToken;

  if (!token) return res.status(401).json({ error: "Not authorized" });

  try {
    const decoded = verifyToken(token);
    req.userId = decoded.userId;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}