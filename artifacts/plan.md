## Overview

This implementation plan defines the development of a lightweight REST API service built with Node.js, Express, and TypeScript. The system exposes a single GET /hello endpoint that returns a JSON response with the message "Hello, World!". The application follows a modular architecture with a single-file server entry point, dedicated route handlers, and middleware for logging and error handling. This plan covers project initialization, TypeScript configuration, server setup, route implementation, middleware integration, and testing to meet all functional and non-functional requirements specified in the architecture.

## Tasks

### 1. Initialize Project Structure and Dependencies
**Description:** Set up the foundational project structure including package.json with all required dependencies and scripts. Create the src/ directory and subdirectories for routes and middleware. This task establishes the Node.js project with Express framework and TypeScript tooling as specified in the technology stack.

**Files to create:**
- package.json
- .gitignore

**Files to modify:**
- None

**Complexity:** Low

**Dependencies:** None

**Acceptance Criteria:**
- package.json includes Node.js 18+ engine specification
- Dependencies: express@4.x, @types/express@4.x
- DevDependencies: typescript@5.x, ts-node@10.x, @types/node@18.x
- Scripts: "dev" (ts-node src/index.ts), "build" (tsc), "start" (node dist/index.js)
- src/ directory structure created with routes/ and middleware/ subdirectories

### 2. Configure TypeScript Build Settings
**Description:** Create the TypeScript configuration file (tsconfig.json) with strict type checking enabled and appropriate compiler options for Node.js 18 target. Configure output directory to dist/, enable source maps for debugging, and set module resolution to node.

**Files to create:**
- tsconfig.json

**Files to modify:**
- None

**Complexity:** Low

**Dependencies:** None

**Acceptance Criteria:**
- target: ES2022
- module: commonjs
- outDir: dist/
- strict: true
- esModuleInterop: true
- skipLibCheck: true
- forceConsistentCasingInFileNames: true
- sourceMap: true
- rootDir: src/

### 3. Implement Server Entry Point
**Description:** Create the main application entry point at src/index.ts that bootstraps the Express server, registers routes, configures middleware, and handles graceful shutdown. The server shall listen on a configurable port from PORT environment variable (default: 3000). Implement error handling for uncaught exceptions and process signals (SIGINT, SIGTERM) for clean shutdown.

**Files to create:**
- src/index.ts

**Files to modify:**
- None

**Complexity:** Medium

**Dependencies:** None

**Acceptance Criteria:**
- Express app instance created and exported for testing
- HTTP server created using node:http module
- Port read from process.env.PORT with default 3000
- 404 handler for undefined routes
- Global error handler middleware
- Graceful shutdown handling (close connections, exit cleanly)
- Startup log message showing port number
- Server starts and listens without errors

### 4. Implement Hello Route Handler
**Description:** Create the /hello route handler in src/routes/hello.ts that defines an Express Router with a single GET endpoint. The endpoint shall return HTTP 200 with JSON response { "message": "Hello, World!" }. The route shall handle edge cases: additional path segments return 404, non-GET methods return 405, and query parameters are silently ignored.

**Files to create:**
- src/routes/hello.ts

**Files to modify:**
- src/index.ts (to register the route)

**Complexity:** Low

**Dependencies:** 1, 2, 3

**Acceptance Criteria:**
- Function `defineHelloRouter()` returns Express Router
- GET /hello returns 200 with { "message": "Hello, World!" }
- GET /hello/extra returns 404
- POST /hello returns 405
- Query parameters accepted but ignored
- Response Content-Type is application/json
- Route registered in src/index.ts with basePath /hello

### 5. Implement Middleware (Logging and Error Handling)
**Description:** Create middleware modules for request logging and error handling. The request logger (src/middleware/logger.ts) shall log incoming request method, path, and timestamp. The error handler (src/middleware/errorHandler.ts) shall catch unhandled errors, log them, and return a 500 response with error details in development and generic message in production.

**Files to create:**
- src/middleware/logger.ts
- src/middleware/errorHandler.ts

**Files to modify:**
- src/index.ts (to apply middleware)

**Complexity:** Low

**Dependencies:** 1, 2, 3

**Acceptance Criteria:**
- Request logger logs: timestamp, method, path, response time
- Error handler catches errors and returns { "error": "Internal Server Error" }
- Error details logged to console
- Production mode returns generic error message
- Middleware applied in correct order in src/index.ts

### 6. Add Unit Tests for Hello Endpoint
**Description:** Create basic unit tests using Node.js built-in assert module to verify the /hello endpoint functionality. Tests shall cover successful response, correct status code, JSON content type, and edge cases (404 for unknown routes, 405 for wrong methods). Tests shall be runnable via npm test.

**Files to create:**
- src/routes/hello.test.ts
- src/index.test.ts

**Files to modify:**
- package.json (add test script)

**Complexity:** Medium

**Dependencies:** 1, 2, 3, 4, 5

**Acceptance Criteria:**
- Test for GET /hello returning 200 status
- Test for response body containing { "message": "Hello, World!" }
- Test for Content-Type: application/json header
- Test for 404 on undefined routes
- Test for 405 on POST /hello
- Test for server startup and shutdown
- npm test runs all tests and reports pass/fail

## File Structure

```
ci-test-5/
├── artifacts/
│   └── plan.md
├── src/
│   ├── middleware/
│   │   ├── errorHandler.ts
│   │   └── logger.ts
│   ├── routes/
│   │   ├── hello.ts
│   │   ├── hello.test.ts
│   │   └── index.ts
│   ├── index.test.ts
│   └── index.ts
├── package.json
├── tsconfig.json
└── .gitignore
```

## Testing Strategy

### Unit Tests
- **src/index.test.ts**: Test server initialization, startup, shutdown, and middleware registration
  - Verify server starts on configurable port
  - Verify graceful shutdown closes connections
  - Verify 404 response for undefined routes

- **src/routes/hello.test.ts**: Test the /hello endpoint behavior
  - GET /hello returns 200 with correct JSON body
  - Response Content-Type is application/json
  - GET /hello/extra returns 404
  - POST /hello returns 405
  - Query parameters are ignored without errors

### Integration Tests
- Start server in test mode and make HTTP requests using Node.js http module
- Verify response times are under 100ms (NFR-01)
- Test concurrent requests do not cause errors

### Manual Testing
- curl http://localhost:3000/hello
- Expected: {"message":"Hello, World!"}
- curl -X POST http://localhost:3000/hello
- Expected: 405 Method Not Allowed

### Test Execution
- Run via `npm test` command
- All tests must pass before deployment
- Test coverage threshold: 80% minimum

## Risks

1. **TypeScript Version Compatibility**: Using TypeScript 5.x with older Express type definitions may cause type errors. Resolution: Pin exact versions in package.json and verify compatibility before development.

2. **Port Binding Conflicts**: If port 3000 is already in use, server startup will fail. Resolution: Implement retry logic with port increment or clear error message suggesting PORT environment variable.

3. **Graceful Shutdown Timing**: Long-running requests may not complete before server closes during shutdown. Resolution: Set reasonable timeout (e.g., 30 seconds) before force-close in shutdown handler.

4. **Testing Environment Setup**: Running tests may require distinct configuration from development. Resolution: Use environment variables (NODE_ENV=test) to toggle behavior between dev/prod/test modes.

5. **Express Router Path Conflicts**: Incorrect path registration may cause route conflicts or unexpected 404s. Resolution: Use explicit path registration and log all registered routes at startup for verification.
