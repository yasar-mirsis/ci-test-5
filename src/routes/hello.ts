import { Router, Request, Response } from 'express';

/**
 * Hello World Router
 * Defines the /hello endpoint that returns a greeting message.
 */
export function defineHelloRouter(): Router {
  const router = Router();

  /**
   * GET /hello
   * Returns a JSON response with a greeting message.
   */
  router.get('/hello', (req: Request, res: Response): void => {
    res.status(200).json({
      message: 'Hello, World!'
    });
  });

  return router;
}
