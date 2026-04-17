import { Request, Response, NextFunction } from 'express';

/**
 * Request logger middleware
 * Logs incoming requests for debugging and monitoring
 * 
 * @param req - The Express request object
 * @param res - The Express response object
 * @param next - The Express next function
 */
export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
}
