import type { NextFunction, Request, Response } from "express";
import { AppError } from "../../lib/utils/AppError.js";
import { authService } from "./auth.service.js";

const register =async (req: Request, res: Response, next: NextFunction) => {
 try {
      const { email, password, name, phone, nativeLang, learningLang } = req.body;
      if (!email || !password || !name || !nativeLang || !learningLang) {
        throw new AppError(
          400,
          "email, password, name, nativeLang, and learningLang are required"
        );
      }

      const result = await authService.register({
        email,
        password,
        name,
        phone,
        nativeLang,
        learningLang,
      });

      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
}

const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new AppError(400, "email and password are required");
    }

    const result = await authService.login(email, password);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export const authController = {
    register,
    login
};