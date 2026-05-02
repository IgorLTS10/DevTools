declare module 'papaparse' {
  interface ParseResult<T> {
    data: T[];
    errors: Array<{ message: string; row?: number }>;
    meta: Record<string, unknown>;
  }

  interface ParseConfig {
    header?: boolean;
    skipEmptyLines?: boolean;
    delimiter?: string;
  }

  function parse<T = Record<string, unknown>>(input: string, config?: ParseConfig): ParseResult<T>;
  function unparse(data: unknown[], config?: Record<string, unknown>): string;

  export { parse, unparse, ParseResult };
  export default { parse, unparse };
}
