import { ExpressResponse, SuccessResponse } from "./types";

interface SendSuccessOptions<T> {
  status?: number;
  message: string;
  data?: T;
  meta?: Record<string, any>;
}

export function sendSuccess<T>(
  res: ExpressResponse,
  options: SendSuccessOptions<T>
) {
  const response: SuccessResponse<T> = {
    success: true,
    message: options.message,
    data: options.data,
    meta: options.meta
  };

  return res.status(options.status ?? 200).json(response);
}
