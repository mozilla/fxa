/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import util = require('util');

interface AppErrorOptions {
  code?: number;
  error?: string;
  errno?: number;
  info?: string;
  message?: string;
  stack?: string;
}

interface AppError extends Error {
  isBoom: true;
  errno: number;
  output: {
    statusCode: number;
    payload: Record<string, any>;
    headers: Record<string, any>;
  };
  cause?: unknown;
  header(name: string, value: unknown): void;
}

const DEFAULTS: Omit<Required<AppErrorOptions>, 'info' | 'stack'> &
  Pick<AppErrorOptions, 'info'> = {
  code: 500,
  error: 'Internal Server Error',
  errno: 999,
  message: 'Unspecified error',
};

function AppError(
  this: AppError,
  options: AppErrorOptions,
  extra?: Record<string, any> | null,
  headers?: Record<string, any>
) {
  this.message = options.message || DEFAULTS.message;
  this.isBoom = true;
  this.stack = options.stack;
  if (!this.stack) {
    Error.captureStackTrace(this, AppError);
  }
  this.errno = options.errno || DEFAULTS.errno;
  var code = options.code || DEFAULTS.code;
  this.output = {
    statusCode: code,
    payload: {
      code: code,
      errno: this.errno,
      error: options.error || DEFAULTS.error,
      message: this.message,
      info: options.info || DEFAULTS.info,
    },
    headers: headers || {},
  };
  var keys = Object.keys(extra || {});
  for (var i = 0; i < keys.length; i++) {
    this.output.payload[keys[i]] = extra?.[keys[i]];
  }
}
type AppErrorClass = typeof AppError &
  (new (
    options: AppErrorOptions,
    extra?: Record<string, any> | null,
    headers?: Record<string, any>
  ) => AppError);
util.inherits(AppError, Error);

AppError.prototype.toString = function () {
  return 'Error: ' + this.message;
};

AppError.prototype.header = function (
  this: AppError,
  name: string,
  value: unknown
) {
  this.output.headers[name] = value;
};

// Accepts AppError-shape, Boom-shape (statusCode), Boom errors (output.payload),
// plain Errors, or null/undefined; merges `context` into payload so callers like
// batch.ts can attach the failing sub-request URL for Sentry.
AppError.from = function from(
  obj: any,
  context?: Record<string, any>
): AppError {
  var source = obj;
  if (
    source &&
    typeof source === 'object' &&
    source.output &&
    source.output.payload
  ) {
    source = source.output.payload;
  }

  var safe = source && typeof source === 'object' ? source : {};
  var code = safe.code || safe.statusCode;
  var errno = safe.errno;
  var message =
    safe.message || (obj instanceof Error ? obj.message : undefined);

  var err = new (AppError as AppErrorClass)(
    {
      code: code,
      errno: errno,
      error: safe.error,
      message: message,
      info: safe.info,
    },
    Object.assign(
      {},
      safe.validation ? { validation: safe.validation } : null,
      // Surface raw upstream in Sentry when we couldn't extract a typed errno or message.
      !errno || !message ? { upstream: obj === undefined ? null : obj } : null,
      context || null
    )
  );
  err.cause = obj && obj.cause;
  return err;
};

AppError.translate = function translate(response: any): AppError {
  if (response instanceof (AppError as any)) {
    return response;
  }

  var error: AppError;
  var payload = response.output.payload;
  if (payload.validation) {
    error = AppError.invalidRequestParameter(payload.validation);
  } else {
    error = new (AppError as AppErrorClass)({
      message: payload.message,
      code: payload.statusCode,
      error: payload.error,
      errno: payload.errno,
      stack: response.stack,
    });
  }

  return error;
};

AppError.notFound = function notFound(): AppError {
  return new (AppError as AppErrorClass)({
    code: 404,
    error: 'Bad Request',
    message: 'Not Found',
  });
};

AppError.unauthorized = function unauthorized(msg?: string): AppError {
  return new (AppError as AppErrorClass)(
    {
      code: 401,
      error: 'Bad Request',
      errno: 100,
      message: 'Unauthorized',
    },
    {
      reason: msg,
    }
  );
};

AppError.deprecated = function unauthorized(msg?: string): AppError {
  return new (AppError as AppErrorClass)({
    code: 410,
    error: 'Gone',
    message: 'This endpoint is no longer supported',
  });
};

AppError.invalidRequestParameter = function invalidRequestParameter(
  val?: unknown
): AppError {
  return new (AppError as AppErrorClass)(
    {
      code: 400,
      error: 'Bad Request',
      errno: 101,
      message: 'Invalid request parameter',
    },
    {
      validation: val,
    }
  );
};

AppError.unsupportedProvider = function unsupportedProvider(
  url?: unknown
): AppError {
  return new (AppError as AppErrorClass)(
    {
      code: 400,
      error: 'Bad Request',
      errno: 102,
      message: 'Unsupported image provider',
    },
    {
      url: url,
    }
  );
};

AppError.requestBlocked = function (): AppError {
  return new (AppError as AppErrorClass)({
    code: 400,
    error: 'Request blocked',
    errno: 125,
    message: 'The request was blocked for security reasons',
  });
};

AppError.tooManyRequests = function (retryAfter?: number): AppError {
  if (!retryAfter) {
    retryAfter = 30;
  }
  return new (AppError as AppErrorClass)(
    {
      code: 429,
      error: 'Too Many Requests',
      errno: 114,
      message: 'Client has sent too many requests',
    },
    {
      retryAfter: retryAfter,
    },
    {
      'retry-after': retryAfter,
    }
  );
};

AppError.processingError = function processingError(res?: unknown): AppError {
  var err = new (AppError as AppErrorClass)({
    code: 500,
    error: 'Internal Server Error',
    errno: 103,
    message: 'Image processing error',
  });
  err.cause = res;
  return err;
};

AppError.oauthError = function oauthError(err?: unknown): AppError {
  return new (AppError as AppErrorClass)(
    {
      code: 503,
      error: 'Service Unavailable',
      errno: 104,
      message: 'OAuth server error',
    },
    {
      cause: err,
    }
  );
};

AppError.authError = function authError(err?: unknown): AppError {
  return new (AppError as AppErrorClass)(
    {
      code: 503,
      error: 'Service Unavailable',
      errno: 105,
      message: 'Auth server error',
    },
    {
      cause: err,
    }
  );
};

export = AppError as AppErrorClass;
