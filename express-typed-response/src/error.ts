import { ExpressResponse, ErrorResponse } from "./types";

interface SendErrorOptions {
  status?: number;
  message: string;
  error?: any;
}

export function sendError(
  res: ExpressResponse,
  options: SendErrorOptions
) {
  const response: ErrorResponse = {
    success: false,
    message: options.message,
    error: options.error
  };

  return res.status(options.status ?? 500).json(response);
}
