import express, { Application, Request, Response } from 'express';
import http, { Server } from 'http';
import { defineHelloRouter } from './routes/hello';
import { requestLogger } from './middleware/requestLogger';
import { errorHandler } from './middleware/errorHandler';

/**
 * Create Express application with middleware and routes configured.
 */
export function createApp(): Application {
  const app: Application = express();

  // Apply middleware
  app.use(requestLogger);

  // Register routes
  const helloRouter = defineHelloRouter();
  app.use(helloRouter);

  // Handle 404 for undefined routes
  app.use((req: Request, res: Response): void => {
    res.status(404).json({ error: 'Not Found' });
  });

  // Apply error handler
  app.use(errorHandler);

  return app;
}

/**
 * Create HTTP server from Express application.
 */
export function createServer(app: Application): Server {
  return http.createServer(app);
}

/**
 * Start the server on the specified port.
 * @param port - Port number to listen on (defaults to 3000)
 */
export function start(app: Application, port: number = 3000): void {
  const server = createServer(app);

  server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });

  // Handle server errors
  server.on('error', (err: NodeJS.ErrnoException) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${port} is already in use. Please use a different port.`);
      process.exit(1);
    } else {
      console.error(`Server error: ${err.message}`);
      process.exit(1);
    }
  });
}

/**
 * Gracefully shutdown the server.
 */
export function shutdown(server: ReturnType<typeof createServer>): void {
  console.log('Shutting down server...');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
}

// Main entry point
const app = createApp();
const port = parseInt(process.env.PORT || '3000', 10);

// Create server instance
const server = createServer(app);

// Handle graceful shutdown
process.on('SIGINT', () => shutdown(server));
process.on('SIGTERM', () => shutdown(server));

// Uncaught exception handler
process.on('uncaughtException', (err: Error) => {
  console.error('Uncaught Exception:', err.message);
  process.exit(1);
});

// Start the server
start(app, port);
