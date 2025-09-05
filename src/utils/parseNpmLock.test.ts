// tests/NpmLockParser.test.ts
import { parseNpmLock } from './parseNpmLock';

describe('parseNpmLock', () => {
  const minimalLock = `
  {
    "name": "demo",
    "lockfileVersion": 2,
    "packages": {
      "": {
        "name": "demo",
        "version": "1.0.0",
        "dependencies": {
          "foo": "^1.0.0"
        }
      },
      "node_modules/foo": {
        "version": "1.0.0",
        "dependencies": {
          "bar": "^2.0.0"
        }
      },
      "node_modules/bar": {
        "version": "2.0.0"
      }
    }
  }`;

  it('produces a graph from a minimal package-lock.json', () => {
    const graph = parseNpmLock(minimalLock);

    // Root node
    expect(graph.get('')).toEqual(['foo']);

    // foo depends on bar
    expect(graph.get('foo')).toEqual(['bar']);

    // bar has no dependencies
    expect(graph.get('bar')).toEqual([]);

    // All nodes exist
    expect(graph.has('foo')).toBe(true);
    expect(graph.has('bar')).toBe(true);
  });

  it('throws on invalid JSON', () => {
    expect(() => parseNpmLock('{ invalid json')).toThrow(
      /`package-lock.json` is not valid JSON/
    );
  });

  it('throws when `packages` section is missing', () => {
    expect(() => parseNpmLock('{}')).toThrow(
      /`package-lock\.json` must contain a `packages` section/
    );
  });
});
