/**
 * Utility to measure execution time of asynchronous functions.
 */
export async function measureExecutionTime<T>(
  label: string,
  fn: () => Promise<T>
): Promise<T> {
  const start = Date.now();
  try {
    return await fn();
  } finally {
    const end = Date.now();
    console.log(`[TIMING] ${label} completed in ${end - start}ms`);
  }
}
