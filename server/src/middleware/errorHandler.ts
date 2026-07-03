import type { Request, Response, NextFunction } from 'express'

export interface AppError extends Error {
  statusCode?: number
}

/** Global error handling middleware */
export function errorHandler(err: AppError, _req: Request, res: Response, _next: NextFunction) {
  console.error('Error:', err.message)

  const statusCode = err.statusCode ?? 500
  const message = err.statusCode ? err.message : '服务器内部错误'

  res.status(statusCode).json({
    success: false,
    error: message,
  })
}

/** Create an error with status code */
export function createError(statusCode: number, message: string): AppError {
  const err = new Error(message) as AppError
  err.statusCode = statusCode
  return err
}
