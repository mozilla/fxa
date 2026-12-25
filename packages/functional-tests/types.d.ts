type hexstring = string;

// got lists its types only under `exports`, which "node" resolution ignores.
declare module 'got' {
  export { default } from 'got/dist/source/index';
}
