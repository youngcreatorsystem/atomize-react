/// <reference types="vite/client" />
declare module 'virtual:props-docs' {
  // An ambient module cannot use a relative import statement, only an import type.
  // eslint-disable-next-line @typescript-eslint/consistent-type-imports
  const docs: Record<string, import('../plugins/props-docs').ComponentDoc>;
  export default docs;
}
interface ImportMetaEnv {
  /** GitHub repository that receives feedback issues, e.g. https://github.com/org/repo */
  readonly VITE_REPO_URL?: string;
}
