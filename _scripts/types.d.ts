declare module 'diffparser' {
  export default function parseDiff(
    diff: string
  ): Array<{ to: string; from: string }>;
}
declare module 'k6/http';
