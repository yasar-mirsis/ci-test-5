import express, { Express, Request, Response, NextFunction } from 'express';
import http, { Server } from 'http';

// Create Express application instance
const app: Express = express();

// Middleware: Request Logger
const requestLogger = (req: Request, res: Response, next: NextFunction): void => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
};

// Middleware: Error Handler
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction): void => {
  console.error(`[${new Date().toISOString()}] Error: ${err.message}`);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Register middleware
app.use(requestLogger);
app.use(express.json());

// Route: GET /hello
app.get('/hello', (req: Request, res: Response, next: NextFunction): void => {
  try {
    res.status(200).json({ message: 'Hello, World!' });
  } catch (error) {
    next(error);
  }
});

// 404 handler for undefined routes
app.use((req: Request, res: Response): void => {
  res.status(404).json({ error: 'Not Found' });
});

// Error handler must be last
app.use(errorHandler);

// Server configuration
const PORT: number = parseInt(process.env.PORT || '3000', 10);
let server: Server;

// Create HTTP server
server = http.createServer(app);

// Graceful shutdown handler
const shutdown = (): void => {
  console.log('Shutting down gracefully...');
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });

  // Force close after 10 seconds
  setTimeout(() => {
    console.error('Forced shutdown after timeout.');
    process.exit(1);
  }, 10000);
};

// Register process signal handlers
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

// Uncaught exception handler
process.on('uncaughtException', (err: Error): void => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

// Unhandled promise rejection handler
process.on('unhandledRejection', (reason: unknown): void => {
  console.error('Unhandled Rejection:', reason);
  process.exit(1);
});

// Start server
const start = (): void => {
  server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

// Export for testing
export { app, server, start, shutdown };

// Start the server when run directly
start();
