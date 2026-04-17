import { Router, Request, Response, NextFunction } from 'express';

/**
 * Hello World response interface
 */
interface HelloResponse {
  message: string;
}

/**
 * Creates and configures the Express Router with the /hello endpoint
 * Implements FR-01, FR-02, FR-03
 */
export function defineHelloRouter(): Router {
  const router = Router();

  /**
   * GET /hello endpoint
   * Returns a JSON response with greeting message
   */
  router.get('/hello', (req: Request, res: Response, next: NextFunction) => {
    try {
      const response: HelloResponse = {
        message: 'Hello, World!'
      };
      res.setHeader('Content-Type', 'application/json');
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  });

  return router;
}
