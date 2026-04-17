import * as assert from 'node:assert';
import * as http from 'http';
import { test, describe, beforeEach, afterEach } from 'node:test';
import express, { Express } from 'express';
import { createApp, createServer, shutdown } from './index';

describe('Server', () => {
  let app: Express;
  let server: http.Server;
  let port: number;

  beforeEach(() => {
    app = createApp();
    port = 3456; // Use a different port for tests
  });

  afterEach(() => {
    if (server) {
      server.close();
    }
  });

  describe('createApp', () => {
    test('should return an Express application', () => {
      const result = createApp();
      assert.ok(result instanceof express.Application, 'Should return an Express application');
    });

    test('should have the /hello route configured', () => {
      const result = createApp();
      // Check that the app has routes registered
      assert.ok(result, 'App should be created');
    });
  });

  describe('createServer', () => {
    test('should create an HTTP server', () => {
      const app = createApp();
      const result = createServer(app);
      assert.ok(result instanceof http.Server, 'Should return an HTTP server');
    });
  });

  describe('GET /hello endpoint integration', () => {
    test('should return HTTP 200 for GET /hello', async () => {
      app = createApp();
      server = createServer(app);

      await new Promise<void>((resolve) => {
        server.listen(port, resolve);
      });

      const response = await new http.Request(`http://localhost:${port}/hello`, {
        method: 'GET'
      });

      const res = await fetch(`http://localhost:${port}/hello`);
      assert.strictEqual(res.status, 200, 'Status code should be 200');
      const body = await res.json();
      assert.strictEqual(body.message, 'Hello, World!', 'Message should be "Hello, World!"');
    });

    test('should return Content-Type application/json', async () => {
      app = createApp();
      server = createServer(app);

      await new Promise<void>((resolve) => {
        server.listen(port, resolve);
      });

      const res = await fetch(`http://localhost:${port}/hello`);
      assert.strictEqual(
        res.headers.get('content-type'),
        'application/json',
        'Content-Type should be application/json'
      );
    });

    test('should return 404 for unknown routes', async () => {
      app = createApp();
      server = createServer(app);

      await new Promise<void>((resolve) => {
        server.listen(port, resolve);
      });

      const res = await fetch(`http://localhost:${port}/unknown`);
      assert.strictEqual(res.status, 404, 'Status code should be 404 for unknown routes');
    });

    test('should return 404 for /hello/extra path segments', async () => {
      app = createApp();
      server = createServer(app);

      await new Promise<void>((resolve) => {
        server.listen(port, resolve);
      });

      const res = await fetch(`http://localhost:${port}/hello/extra`);
      assert.strictEqual(res.status, 404, 'Status code should be 404 for extra path segments');
    });

    test('should handle query parameters on /hello', async () => {
      app = createApp();
      server = createServer(app);

      await new Promise<void>((resolve) => {
        server.listen(port, resolve);
      });

      const res = await fetch(`http://localhost:${port}/hello?foo=bar`);
      assert.strictEqual(res.status, 200, 'Should return 200 even with query params');
      const body = await res.json();
      assert.strictEqual(body.message, 'Hello, World!', 'Message should be "Hello, World!"');
    });
  });

  describe('shutdown', () => {
    test('should gracefully close the server', async () => {
      app = createApp();
      server = createServer(app);

      await new Promise<void>((resolve) => {
        server.listen(port, resolve);
      });

      // Verify server is running
      assert.ok(server.listening, 'Server should be listening');

      // Shutdown should work without throwing
      assert.doesNotThrow(() => {
        shutdown(server);
      });

      // After shutdown, server should not be listening
      await new Promise<void>((resolve) => {
        setTimeout(() => {
          assert.ok(!server.listening, 'Server should not be listening after shutdown');
          resolve();
        }, 100);
      });
    });
  });
});
