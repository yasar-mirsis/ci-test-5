import * as assert from 'node:assert';
import { test, describe } from 'node:test';
import { Router } from 'express';
import { defineHelloRouter } from './hello';

describe('Hello Router', () => {
  let router: Router;

  beforeEach(() => {
    router = defineHelloRouter();
  });

  describe('GET /hello', () => {
    test('should return HTTP 200 status code', () => {
      const mockRes = {
        statusValue: 0,
        headers: {} as Record<string, string>,
        jsonValue: null as unknown,
        status: function(code: number) {
          this.statusValue = code;
          return this;
        },
        setHeader: function(key: string, value: string) {
          this.headers[key] = value;
          return this;
        },
        json: function(data: unknown) {
          this.jsonValue = data;
          return this;
        }
      };

      const mockReq = {
        method: 'GET',
        path: '/hello'
      };

      const mockNext = () => {};

      // Find the route handler for GET /hello
      const routes = router.stack
        .filter((layer: any) => layer.route)
        .map((layer: any) => layer.route);

      const helloRoute = routes.find((route: any) => route.path === '/hello');
      assert.ok(helloRoute, 'Hello route should exist');

      const getHandler = helloRoute.stack.find((layer: any) => layer.method === 'get');
      assert.ok(getHandler, 'GET handler should exist');

      getHandler.handler(mockReq as any, mockRes as any, mockNext);

      assert.strictEqual(mockRes.statusValue, 200, 'Status should be 200');
    });

    test('should return JSON response with message field', () => {
      const mockRes = {
        statusValue: 0,
        headers: {} as Record<string, string>,
        jsonValue: null as unknown,
        status: function(code: number) {
          this.statusValue = code;
          return this;
        },
        setHeader: function(key: string, value: string) {
          this.headers[key] = value;
          return this;
        },
        json: function(data: unknown) {
          this.jsonValue = data;
          return this;
        }
      };

      const mockReq = {
        method: 'GET',
        path: '/hello'
      };

      const mockNext = () => {};

      const routes = router.stack
        .filter((layer: any) => layer.route)
        .map((layer: any) => layer.route);

      const helloRoute = routes.find((route: any) => route.path === '/hello');
      const getHandler = helloRoute.stack.find((layer: any) => layer.method === 'get');

      getHandler.handler(mockReq as any, mockRes as any, mockNext);

      assert.ok(mockRes.jsonValue !== null, 'Response should have a value');
      assert.strictEqual(typeof mockRes.jsonValue, 'object', 'Response should be an object');
      assert.ok('message' in mockRes.jsonValue, 'Response should have message field');
    });

    test('should return message field with value "Hello, World!"', () => {
      const mockRes = {
        statusValue: 0,
        headers: {} as Record<string, string>,
        jsonValue: null as unknown,
        status: function(code: number) {
          this.statusValue = code;
          return this;
        },
        setHeader: function(key: string, value: string) {
          this.headers[key] = value;
          return this;
        },
        json: function(data: unknown) {
          this.jsonValue = data;
          return this;
        }
      };

      const mockReq = {
        method: 'GET',
        path: '/hello'
      };

      const mockNext = () => {};

      const routes = router.stack
        .filter((layer: any) => layer.route)
        .map((layer: any) => layer.route);

      const helloRoute = routes.find((route: any) => route.path === '/hello');
      const getHandler = helloRoute.stack.find((layer: any) => layer.method === 'get');

      getHandler.handler(mockReq as any, mockRes as any, mockNext);

      assert.strictEqual(
        (mockRes.jsonValue as { message: string }).message,
        'Hello, World!',
        'Message should be "Hello, World!"'
      );
    });

    test('should set Content-Type header to application/json', () => {
      const mockRes = {
        statusValue: 0,
        headers: {} as Record<string, string>,
        jsonValue: null as unknown,
        status: function(code: number) {
          this.statusValue = code;
          return this;
        },
        setHeader: function(key: string, value: string) {
          this.headers[key] = value;
          return this;
        },
        json: function(data: unknown) {
          this.jsonValue = data;
          return this;
        }
      };

      const mockReq = {
        method: 'GET',
        path: '/hello'
      };

      const mockNext = () => {};

      const routes = router.stack
        .filter((layer: any) => layer.route)
        .map((layer: any) => layer.route);

      const helloRoute = routes.find((route: any) => route.path === '/hello');
      const getHandler = helloRoute.stack.find((layer: any) => layer.method === 'get');

      getHandler.handler(mockReq as any, mockRes as any, mockNext);

      assert.strictEqual(
        mockRes.headers['Content-Type'],
        'application/json',
        'Content-Type should be application/json'
      );
    });

    test('should ignore query parameters', () => {
      const mockRes = {
        statusValue: 0,
        headers: {} as Record<string, string>,
        jsonValue: null as unknown,
        status: function(code: number) {
          this.statusValue = code;
          return this;
        },
        setHeader: function(key: string, value: string) {
          this.headers[key] = value;
          return this;
        },
        json: function(data: unknown) {
          this.jsonValue = data;
          return this;
        }
      };

      const mockReq = {
        method: 'GET',
        path: '/hello',
        query: { foo: 'bar' }
      };

      const mockNext = () => {};

      const routes = router.stack
        .filter((layer: any) => layer.route)
        .map((layer: any) => layer.route);

      const helloRoute = routes.find((route: any) => route.path === '/hello');
      const getHandler = helloRoute.stack.find((layer: any) => layer.method === 'get');

      getHandler.handler(mockReq as any, mockRes as any, mockNext);

      assert.strictEqual(mockRes.statusValue, 200, 'Should still return 200 with query params');
      assert.strictEqual(
        (mockRes.jsonValue as { message: string }).message,
        'Hello, World!',
        'Message should still be "Hello, World!"'
      );
    });
  });

  describe('Router configuration', () => {
    test('should return a Router instance', () => {
      const result = defineHelloRouter();
      assert.ok(result instanceof Router, 'Should return an Express Router instance');
    });
  });
});
