# AGENTS.md — ci-test-5

This file describes the project for AI agents working on implementation issues.

## Project Context

# Analysis Document: ci-test-5

## Stakeholders

| Role | Responsibility | Priority |
|------|----------------|----------|
| Development Team | Implement the REST API | Must |
| QA Team | Test the endpoint functionality | Must |
| DevOps Team | Deploy and maintain the service | Should |
| Product Owner | Define and validate requirements | Must |

## User Stories

### US-1: Hello World Endpoint
**As a** developer consuming the API  
**I want to** make a GET request to /hello  
**So that** I can verify the API is running and responding correctly

**Acceptance Criteria:**
- [ ] GET /hello returns HTTP 200 status code
- [ ] Response body contains JSON with a "message" field
- [ ] The "message" field value is exactly "Hello, World!"
- [ ] Response Content-Type header is application/json
- [ ] Endpoint is accessible via standard HTTP methods

## Functional Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-01 | System shall expose a single HTTP endpoint at path /hello | Must |
| FR-02 | Endpoint shall accept only GET requests | Must |
| FR-03 | Endpoint shall return a JSON response with structure { "message": "Hello, World!" } | Must |
| FR-04 | System shall be built using Node.js runtime | Must |
| FR-05 | System shall use Express framework for routing | Must |
| FR-06 | System shall be written in TypeScript | Must |
| FR-07 | Server entry point shall be contained in a single file | Must |

## Non-Functional Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| NFR-01 | Response time shall be under 100ms for the /hello endpoint | Should |
| NFR-02 | Code shall follow TypeScript best practices and type safety | Should |
| NFR-03 | Application shall run on a configurable port (default: 3000) | Should |
| NFR-04 | Dependencies shall be minimal and well-documented in package.json | Should |
| NFR-05 | Code shall include basic error handling for uncaught exceptions | Could |
| NFR-06 | Application shall log startup and request information | Could |

## Edge Cases

| ID | Scenario | Expected Behavior |
|----|----------|-------------------|
| EC-01 | Request to /hello with query parameters (e.g., /hello?foo=bar) | Return successful response; query params ignored |
| EC-02 | Request to /hello with additional path segments (e.g., /hello/extra) | Return 404 Not Found |
| EC-03 | POST/PUT/DELETE request to /hello | Return 405 Method Not Allowed |
| EC-04 | Request to undefined routes | Return 404 Not Found |
| EC-05 | Server starts on a port already in use | Exit with error code and descriptive message |
| EC-06 | Malformed HTTP request | Return 400 Bad Request or close connection |
| EC-07 | Client disconnects before response completes | Gracefully handle without crashing |

## Assumptions

1. **Port Configuration**: The application will use port 3000 by default, with support for environment variable override (PORT).
2. **Hosting Environment**: The application will be deployed in a standard Node.js compa

[... truncated for brevity ...]

## Architecture

# ci-test-5 Architecture Document

## System Overview

ci-test-5 is a lightweight REST API service built on Node.js with Express framework and TypeScript. The system exposes a single `/hello` endpoint that returns a JSON response with a greeting message. This is a stateless, single-file server application designed for simplicity, maintainability, and ease of deployment.

**Key Characteristics:**
- Single HTTP endpoint (GET /hello)
- Stateless architecture with no external dependencies
- Configurable port via environment variable
- Minimal codebase for maximum clarity

## Components

### 1. Server Entry Point (`src/index.ts`)
**Responsibility:** Application bootstrap, HTTP server creation, route registration, and graceful shutdown handling.

**Interfaces:**
- `createServer(app: Express): http.Server` - Creates and configures the HTTP server
- `start(port: number): void` - Initiates the server listening on specified port
- `shutdown(): void` - Gracefully closes server connections

**Dependencies:** Express application instance, Node.js http module

### 2. Router (`src/routes/hello.ts`)
**Responsibility:** Defines and implements the `/hello` route handler.

**Interfaces:**
- `defineHelloRouter(): Router` - Returns an Express Router configured with the /hello endpoint

**Dependencies:** Express Router

### 3. Middleware Stack
**Responsibility:** Request processing pipeline including error handling and logging.

**Interfaces:**
- `errorHandler(err: Error, req: Request, res: Response, next: NextFunction): void` - Catches and formats errors
- `requestLogger(req: Request, res: Response, next: NextFunction): void` - Logs incoming requests

## Data Model

### Entities

This application has no persistent data entities. All responses are generated dynamically.

### Response Schema

```typescript
interface HelloResponse {
  message: string;  // Always "Hello, World!"
}
```

**Example:**
```json
{
  "message": "Hello, World!"
}
```

### Relationships

N/A - Stateless application with no data persistence.

## API Contracts

### GET /hello

**Description:** Returns a greeting message confirming the API is operational.

**Request:**
- Method: `GET`
- Path: `/hello`
- Headers:
  - `Accept: application/json` (optional, defaults to JSON)
- Query Parameters: None required (ignored if provided)
- Body: None expected

**Success Response (200 OK):**
- Status: `200`
- Content-Type: `application/json`
- Body:
```json
{
  "message": "Hello, World!"
}
```

**Error Responses:**

| Status | Code | Description |
|--------|------|-------------|
| 404 | NOT_FOUND | Route not found (e.g., /hello/extra) |
| 405 | METHOD_NOT_ALLOWED | Non-GET method used on /hello |
| 500 | INTERNAL_ERROR | Unexpected server error |

**Edge Case Handling:**
- Query parameters: Accepted but ignored (EC-01)
- Additional path segments: Return 404 (EC-02)
- Non-GET methods: Return 405 (EC-03)
- Undefined routes: Return 404 (EC-04)

## Technology Stack

| Technology | Version | Justification |
|--------

[... truncated for brevity ...]

## Working Guidelines

- Read this file and README.md before starting any work
- Follow existing code patterns and conventions
- Write clean, production-quality code with proper error handling
- Create or update tests if a testing setup exists
- Do NOT run git commands — the pipeline handles commits and pushes
- Do NOT ask questions — you are running in an automated pipeline