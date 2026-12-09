/// <reference types="vite/client" />
declare module '@versions' {
  const versions: { versions: import('./lib/versions').Version[] };
  export default versions;
}
declare module '@news' {
  const news: import('./lib/types').Article[];
  export default news;
}
