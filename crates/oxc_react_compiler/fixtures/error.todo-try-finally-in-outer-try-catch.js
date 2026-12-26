// The rethrow after the finalizer is a `throw` inside of `try`/`catch`.
function run(callback, cleanup) {
  try {
    try {
      callback();
    } finally {
      cleanup();
    }
  } catch {
    return 'caught';
  }
  return 'normal';
}
