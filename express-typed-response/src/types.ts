import { Response } from "express";

export interface SuccessResponse<T> {
  success: true;
  message: string;
  data?: T;
  meta?: Record<string, any>;
}

export interface ErrorResponse {
  success: false;
  message: string;
  error?: any;
}

export type ExpressResponse = Response;
