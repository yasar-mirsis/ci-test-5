import express, { Express, Request, Response, NextFunction } from 'express';
import { createServer as createHttpServer, Server as HttpServer } from 'http';
import { defineHelloRouter } from './routes/hello';
import { errorHandler } from './middleware/errorHandler';
import { requestLogger } from './middleware/requestLogger';

/**
 * Creates and configures the Express application
 * @returns Configured Express app instance
 */
function createApp(): Express {
  const app: Express = express();

  // Middleware
  app.use(requestLogger);
  app.use(express.json());

  // Routes
  const helloRouter = defineHelloRouter();
  app.use(helloRouter);

  // 404 handler for undefined routes
  app.use((req: Request, res: Response, next: NextFunction): void => {
    res.status(404).json({ error: 'Not Found', message: `Cannot ${req.method} ${req.path}` });
  });

  // Error handler
  app.use(errorHandler);

  return app;
}

/**
 * Creates and configures the HTTP server
 * @param app - The Express application instance
 * @returns Configured HTTP server instance
 */
function createServer(app: Express): HttpServer {
  return createHttpServer(app);
}

/**
 * Gracefully shuts down the server
 * @param server - The HTTP server to close
 */
function shutdown(server: HttpServer): void {
  console.log('Shutting down gracefully...');
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });

  // Force close after 10 seconds
  setTimeout(() => {
    console.error('Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
}

/**
 * Starts the server on the specified port
 * @param port - The port to listen on
 */
function start(port: number): void {
  const app: Express = createApp();
  const server: HttpServer = createServer(app);

  server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`API available at http://localhost:${port}/hello`);
  });

  // Handle uncaught exceptions
  process.on('uncaughtException', (err: Error) => {
    console.error('Uncaught Exception:', err);
    shutdown(server);
  });

  // Handle unhandled promise rejections
  process.on('unhandledRejection', (reason: unknown) => {
    console.error('Unhandled Rejection:', reason);
    shutdown(server);
  });

  // Handle SIGTERM for graceful shutdown
  process.on('SIGTERM', () => {
    console.log('SIGTERM received');
    shutdown(server);
  });

  // Handle SIGINT for graceful shutdown
  process.on('SIGINT', () => {
    console.log('SIGINT received');
    shutdown(server);
  });
}

// Get port from environment variable or default to 3000
const PORT: number = parseInt(process.env.PORT || '3000', 10);

// Start the server
start(PORT);
