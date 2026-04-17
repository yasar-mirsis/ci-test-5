import { Request, Response, NextFunction } from 'express';

/**
 * Error handler middleware
 * Catches and formats errors for consistent error responses
 * 
 * @param err - The error that was thrown
 * @param req - The Express request object
 * @param res - The Express response object
 * @param next - The Express next function
 */
export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error('[ERROR]', err.message);
  
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
}
