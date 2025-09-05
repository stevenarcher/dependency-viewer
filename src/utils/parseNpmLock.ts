

interface NpmLockPackage {
  version?: string;
  dependencies?: Record<string, string>;
}

/**
 * Parses a npm `package-lock.json` file and builds an adjacency list that
 * represents the dependency graph.
 *
 * The key is the same string that appears under `packages` in the lock‑file, with the `node_modules/` prefix stripped.
 *
 * Example result:
 *
 * ```ts
 * {
 *   "": ["foo@1.2.3", "bar@4.5.6"],
 *   "foo@1.2.3": ["baz@7.8.9"],
 *   "bar@4.5.6": [],
 *   "baz@7.8.9": []
 * }
 * ```
 *
 * @param content  The raw text of a `package-lock.json` file
 * @returns A map where the key is a node id and the value is an array of node ids that the key depends on
 *
 * @throws  If the JSON cannot be parsed, or the file does not contain a `packages` section
 */
export const parseNpmLock = (content: string): Map<string, string[]> => {
  let data: any;
  try {
    data = JSON.parse(content);
  } catch {
    throw new Error('`package-lock.json` is not valid JSON.');
  }

  const packages = data.packages;
  if (!packages || typeof packages !== 'object') {
    throw new Error('`package-lock.json` must contain a `packages` section.');
  }

  const graph = new Map<string, string[]>();

  const cleanKey = (key: string) =>
    key.startsWith('node_modules/') ? key.slice('node_modules/'.length) : key;

  for (const [rawKey, npmPackage] of Object.entries<NpmLockPackage>(packages)) {
    const nodeId = cleanKey(rawKey);
    const deps= npmPackage.dependencies ?? {};
    const depIds = Object.keys(deps); // use dependency *name* only
    graph.set(nodeId, depIds);
  }

  return graph;
}
