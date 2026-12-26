// @validateRefAccessDuringRender
/**
 * Fault tolerance test: two independent errors should both be reported.
 *
 * Error 1 (BuildHIR): `try/finally` inside of `try/catch` is not supported
 * Error 2 (ValidateNoRefAccessInRender): reading ref.current during render
 */
function Component() {
  const ref = useRef(null);

  // Error: try/finally inside of try/catch (Todo from BuildHIR)
  try {
    try {
      doSomething();
    } finally {
      cleanup();
    }
  } catch {}

  // Error: reading ref during render
  const value = ref.current;

  return <div>{value}</div>;
}
