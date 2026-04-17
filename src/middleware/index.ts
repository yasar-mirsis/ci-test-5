import { Request, Response, NextFunction } from 'express';

/**
 * Request logger middleware (NFR-06)
 * Logs incoming requests with timestamp, method, and path
 */
export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
}

/**
 * Error handler middleware (NFR-05)
 * Catches and formats errors, returns appropriate JSON responses
 */
export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error(`Error: ${err.message}`);
  res.status(500).json({ error: 'Internal Server Error' });
}
