import { Request, Response, NextFunction } from 'express';

/**
 * Error handler middleware (NFR-05)
 * Catches and formats errors, returns appropriate JSON responses
 * Returns error details in development and generic message in production
 */
export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error(`Error: ${err.message}`);
  
  // Check if we're in development mode
  const isDevelopment = process.env.NODE_ENV !== 'production';
  
  if (isDevelopment) {
    // In development, return error details
    res.status(500).json({ 
      error: 'Internal Server Error',
      message: err.message,
      stack: err.stack
    });
  } else {
    // In production, return generic message
    res.status(500).json({ error: 'Internal Server Error' });
  }
}
