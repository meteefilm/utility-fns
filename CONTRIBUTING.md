# Contributing

This package is maintained as a shared utility package for company JavaScript, Node, Next.js, and React projects.

## Development

```bash
npm install
npm test
npm run test:types
```

## Before Publishing

```bash
npm test
npm run test:types
npm pack --dry-run
```

Check that the packed files include only the public entrypoint, declarations, source utilities, README, migration notes, changelog, license, and package metadata.

## Release workflow

Pull requests to main and pushes to main run CI only. To release an approved version, push a tag named exactly `v<version>` for the version in the tagged commit’s `package.json`. For example, version `2.2.0` requires tag `v2.2.0`. The publish workflow verifies the tag, runs the full CI matrix, then publishes with npm provenance. A mismatched tag fails before publishing.

## Guidelines

- Keep the CommonJS entrypoint compatible with Node.js 14 and newer.
- Avoid breaking existing function names unless a major version is planned.
- Add or update TypeScript declarations for public exports.
- Add smoke test coverage for new helpers.
- Prefer small, dependency-light helpers that are useful across multiple projects.
