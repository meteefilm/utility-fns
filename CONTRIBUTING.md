# Contributing

This package is maintained as a shared utility package for company JavaScript, Node, Next.js, and React projects.

## Development

```bash
npm install
npm test
```

## Before Publishing

```bash
npm test
npm pack --dry-run
```

Check that the packed files include only the public entrypoint, declarations, source utilities, README, migration notes, changelog, license, and package metadata.

## Guidelines

- Keep the CommonJS entrypoint compatible with Node.js 14 and newer.
- Avoid breaking existing function names unless a major version is planned.
- Add or update TypeScript declarations for public exports.
- Add smoke test coverage for new helpers.
- Prefer small, dependency-light helpers that are useful across multiple projects.
