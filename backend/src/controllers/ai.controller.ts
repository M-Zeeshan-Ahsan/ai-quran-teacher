import { Request, Response, NextFunction } from "express";
import { askAI } from "../services/ai.service.js";
import handleResponse from "../utils/response.js";
import ApiError from "../utils/ApiError.js";

export const chatWithAI = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { message } = req.body;

    if (!message) {
      throw new ApiError(400, "Message is required");
    }

    const answer = await askAI(message);

    return handleResponse(
      res,
      200,
      "AI response generated successfully",
      answer,
    );
  } catch (error) {
    next(error);
  }
};
