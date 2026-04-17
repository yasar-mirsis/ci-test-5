import { Request, Response, NextFunction } from 'express';

/**
 * Request logger middleware (NFR-06)
 * Logs incoming requests with timestamp, method, and path
 */
export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
}
