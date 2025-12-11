declare module 'd3-interpolate-path' {
  export function interpolatePath(
    a: string,
    b: string,
    options?: {
      normalize?: boolean;
      arcLength?: number;
    }
  ): (t: number) => string;
}
