/**
 * Fault tolerance test: two independent errors should both be reported.
 *
 * Error 1 (BuildHIR): `try/finally` inside of `try/catch` is not supported
 * Error 2 (InferMutationAliasingEffects): Mutation of frozen props
 */
function Component(props) {
  // Error: try/finally inside of try/catch (Todo from BuildHIR)
  try {
    try {
      doWork();
    } finally {
      doCleanup();
    }
  } catch {}

  // Error: mutating frozen props
  props.value = 1;

  return <div>{props.value}</div>;
}
