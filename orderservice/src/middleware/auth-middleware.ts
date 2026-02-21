import { Request, Response, NextFunction } from "express";
import { validateTokenWithAuth } from "../utils/external-apis";
import dotenv from "dotenv";
dotenv.config();

export const authMiddleware = async (req: any, res: Response, next: NextFunction) => {
  try {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ message: "No token provided" });

    const token = header.split(" ")[1];
    const user = await validateTokenWithAuth(token);
    req.user = user;
    next();
  } catch (err: any) {
    console.error("Auth error:", err?.message || err);
    return res.status(401).json({ message: "Unauthorized" });
  }
};
