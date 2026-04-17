import { Router, Request, Response } from 'express';

/**
 * Hello Response Interface
 */
interface HelloResponse {
  message: string;
}

/**
 * Creates and configures the hello router
 * @returns Express Router with /hello endpoint
 */
export function defineHelloRouter(): Router {
  const router = Router();

  /**
   * GET /hello
   * Returns a greeting message confirming the API is operational
   */
  router.get('/hello', (req: Request, res: Response): void => {
    const response: HelloResponse = {
      message: 'Hello, World!'
    };
    res.status(200).json(response);
  });

  return router;
}
