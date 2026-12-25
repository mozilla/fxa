declare module 'convict-format-with-moment';
declare module 'convict-format-with-validator';
declare module 'morgan';
declare module 'proxyquire';

declare namespace Express {
  interface Response {
    charset?: string;
  }
}
