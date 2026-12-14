/** Sends only the namespaces client components need, keeping the RSC payload small. */
export function pickMessages<T extends Record<string, unknown>, K extends keyof T>(
  messages: T,
  namespaces: readonly K[],
): Pick<T, K> {
  const picked = {} as Pick<T, K>;
  for (const ns of namespaces) {
    if (messages[ns] !== undefined) picked[ns] = messages[ns];
  }
  return picked;
}
