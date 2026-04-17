import { Request, Response, NextFunction } from 'express';

/**
 * Error Handler Middleware
 * Catches errors and returns appropriate JSON error responses.
 */
export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error(`[${new Date().toISOString()}] Error: ${err.message}`);
  
  const status = (err as { status?: number }).status || 500;
  res.status(status).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
}
