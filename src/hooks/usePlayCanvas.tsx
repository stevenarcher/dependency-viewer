import { type RefObject, useEffect, useRef } from "react";
import {Application, Mouse, Keyboard} from "playcanvas";

/**
 * React hook that mounts a PlayCanvas `Application` on the supplied `<canvas>`
 * element and keeps the instance alive while the component is mounted.
 *
 * The hook takes a `ref` to a `<canvas>` element (or `null` if the ref is
 * still unmounted) and returns the underlying `Application`.  When the
 * component unmounts the PlayCanvas engine is destroyed automatically.
 *
 * ### Why a hook?
 *
 * 1. **Encapsulation** – All engine‑creation logic lives in one place
 * 2. **Re‑activity** – The hook re‑initialises the application whenever
 *    the referenced canvas changes (useful when you swap canvases)
 * 3. **Cleanup** – Vite/React will call the cleanup function returned
 *    from `useEffect`, ensuring the engine is destroyed on unmount
 *
 * ### Typical usage
 *
 * ```tsx
 * import { type FunctionComponent, useRef } from "react";
 * import { usePlayCanvas } from "./hooks/usePlayCanvas";
 *
 * const MyScene: FunctionComponent = () => {
 *   const canvasRef = useRef<HTMLCanvasElement>(null);
 *   const app = usePlayCanvas(canvasRef);
 *
 *   // `app` is null while the canvas is not yet available
 *   // Once ready, you can start adding entities, lights, etc...
 *
 *   return <canvas ref={canvasRef} style={{ width: 800, height: 600 }} />;
 * };
 * ```
 *
 * @param canvasRef - A React ref object that should reference a `<canvas>`
 *   element. The ref must eventually point to an actual DOM node.
 *
 * @returns The `Application` instance that was created for the canvas,
 *   or `null` if the canvas ref is still undefined.  The returned value
 *   is memoised per component instance and will be cleaned up when the
 *   component unmounts.
 *
 * @see https://playcanvas.com/documentation/engine/api/PlayCanvas/Application
 */
export const usePlayCanvas = (
  canvasRef: RefObject<HTMLCanvasElement|null>
): Application | null => {
  const appRef = useRef<Application | null>(null);

  useEffect(() => {
    // No canvas: cannot create an Application instance
    if (!canvasRef.current) return;
    const app = new Application(canvasRef.current, { mouse: new Mouse(canvasRef.current), keyboard: new Keyboard() });

    app.start();
    appRef.current = app;

    return () => {
      app.destroy();
    };
  }, [canvasRef]);

  return appRef.current;
}
