import express, { Express, Request, Response, NextFunction } from 'express';
import http from 'http';

/**
 * Hello World response interface
 */
interface HelloResponse {
  message: string;
}

/**
 * Creates the Express application with route configuration
 */
function createApp(): Express {
  const app: Express = express();

  // Request logger middleware (NFR-06)
  app.use((req: Request, res: Response, next: NextFunction) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
  });

  // GET /hello endpoint (FR-01, FR-02, FR-03)
  app.get('/hello', (req: Request, res: Response, next: NextFunction) => {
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

  // Handle undefined routes (EC-04)
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.status(404).json({ error: 'Not Found' });
  });

  // Error handler middleware (NFR-05)
  app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(`Error: ${err.message}`);
    res.status(500).json({ error: 'Internal Server Error' });
  });

  return app;
}

/**
 * Creates and configures the HTTP server
 */
function createServer(app: Express): http.Server {
  const server = http.createServer(app);
  return server;
}

/**
 * Gracefully shuts down the server
 */
function shutdown(server: http.Server): void {
  console.log('Shutting down gracefully...');
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });

  // Force close after 10 seconds if connections don't close gracefully
  setTimeout(() => {
    console.error('Forcing shutdown after timeout');
    process.exit(1);
  }, 10000);
}

/**
 * Starts the server on the specified port
 */
function start(port: number): void {
  const app: Express = createApp();
  const server: http.Server = createServer(app);

  // Handle uncaught exceptions (NFR-05)
  process.on('uncaughtException', (err: Error) => {
    console.error('Uncaught Exception:', err);
    shutdown(server);
  });

  // Handle unhandled promise rejections (NFR-05)
  process.on('unhandledRejection', (reason: unknown) => {
    console.error('Unhandled Rejection:', reason);
    shutdown(server);
  });

  // Handle graceful shutdown signals
  process.on('SIGINT', () => {
    console.log('Received SIGINT. Shutting down...');
    shutdown(server);
  });

  process.on('SIGTERM', () => {
    console.log('Received SIGTERM. Shutting down...');
    shutdown(server);
  });

  server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`Endpoint available at http://localhost:${port}/hello`);
  });

  // Handle server errors (EC-05)
  server.on('error', (err: NodeJS.ErrnoException) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${port} is already in use. Please use a different port.`);
      process.exit(1);
    } else {
      console.error('Server error:', err);
      process.exit(1);
    }
  });
}

// Get port from environment variable or use default (NFR-03)
const PORT: number = parseInt(process.env.PORT || '3000', 10);

// Start the server
start(PORT);
