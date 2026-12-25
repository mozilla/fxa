import type { NextFunction, Request, Response } from 'express';

// cookie-session fills the session on every /api route.
export type Req = Omit<Request, 'session'> & { session: any };
export type Res = Response;
export type Next = NextFunction;
