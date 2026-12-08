# Wendesk Developer Toolkit

[![CI](https://github.com/wendesk/wendesk-dev-toolkit/actions/workflows/ci.yml/badge.svg)](https://github.com/wendesk/wendesk-dev-toolkit/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)

Small, framework-agnostic TypeScript building blocks for developers building SaaS backends and API services.

> **Project status: early-stage / 0.1.0.** This is a new project. It does not currently claim external adoption, package downloads, dependent repositories, or third-party contributors. APIs may change before 1.0.0. Please review and test the code before production use.

## Why this project exists

SaaS teams repeatedly solve the same foundational problems: request correlation, predictable errors, input parsing and pagination. These concerns are easy to implement inconsistently across services. This toolkit provides small, dependency-light examples that developers can inspect, test and adapt rather than introducing a large framework.

The project is intended for independent use by the wider developer community. It is not a release of Wendesk's commercial CRM or proprietary application code.

## What's included

| Utility | Purpose |
| --- | --- |
| `AppError` | Error type with a stable machine-readable code and HTTP status |
| `createRequestId()` | Generate a UUID request/correlation identifier |
| `parsePositiveInteger()` | Validate positive safe integers without silent coercion |
| `paginate()` | Return consistent pagination metadata for an in-memory collection |

The package deliberately does **not** provide authentication, authorization, database access, tenant isolation, telemetry or network calls.

## Requirements

- Node.js 20 or newer
- npm
- TypeScript 5.4 or newer (development)

## npm package

The repository is prepared for publication as **`@wendesk/dev-toolkit`**. The npm package is not considered published until the first successful release appears on the npm registry.

After publication, install it with:

```bash
npm install @wendesk/dev-toolkit
```

Then import the public helpers:

```ts
import {
  AppError,
  createRequestId,
  paginate,
  parsePositiveInteger
} from "@wendesk/dev-toolkit";
```

Releases are intended to be published from version tags using the GitHub Actions workflow in `.github/workflows/publish.yml` and npm trusted publishing (OIDC). See the npm documentation for [trusted publishers](https://docs.npmjs.com/trusted-publishers/).

## Get started

Clone the repository and install its development dependencies:

```bash
git clone https://github.com/wendesk/wendesk-dev-toolkit.git
cd wendesk-dev-toolkit
npm install
npm test
npm run build
```

## Usage example

The source is TypeScript and uses Node.js built-ins only.

```ts
import {
  AppError,
  createRequestId,
  paginate,
  parsePositiveInteger
} from "./src/index.js";

const requestId = createRequestId();

const parsedLimit = parsePositiveInteger("25", 100);
if (!parsedLimit.ok) {
  throw new AppError("INVALID_LIMIT", parsedLimit.error, 400);
}

const page = paginate(
  ["lead-1", "lead-2", "lead-3"],
  parsedLimit.value,
  0
);

console.log({ requestId, ...page });
```

Example output (the request ID is generated at runtime):

```json
{
  "requestId": "<generated-uuid>",
  "items": ["lead-1", "lead-2", "lead-3"],
  "total": 3,
  "limit": 25,
  "offset": 0,
  "hasNextPage": false
}
```

## Project structure

```text
src/
  index.ts          # Public utility exports
tests/
  index.test.ts     # Node.js test-runner tests
.github/
  workflows/
    ci.yml          # Build and test on pushes and pull requests
```

## Design principles

1. **Small and composable:** each helper should solve one clearly scoped problem.
2. **Explicit failure:** invalid input should produce a documented error or typed result.
3. **No hidden services:** utilities must not make unexpected network calls or collect telemetry.
4. **Framework-neutral:** avoid coupling the core package to a web framework or database.
5. **Testable:** favor deterministic behavior and clear contracts.
6. **Security-conscious:** document the boundary of each helper; do not imply that a utility replaces application security controls.

## Roadmap

The roadmap is driven by community feedback. Potential areas for future work include:

- Cursor-pagination primitives with documented encoding and validation.
- Structured logger interfaces and request-context adapters.
- Additional configuration parsing helpers.
- Framework integration examples maintained as optional examples.
- Broader edge-case tests and API stability review.

A roadmap item is a proposal, not a claim that the feature is already implemented. Please open an issue to discuss a use case before a large contribution.

## Security and limitations

These helpers are not a security framework. Applications must still implement authentication, authorization, input validation at trust boundaries, rate limiting, secret management, secure logging and appropriate data protection.

Never commit API keys, tokens, private keys, production configuration or customer data. See [SECURITY.md](SECURITY.md) for vulnerability reporting.

## Contributing

Issues, documentation improvements and focused pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md), run the test suite and include tests for behavior changes. Contributions should be original or appropriately licensed and must not contain proprietary Wendesk code.

## Ecosystem impact and project maturity

This repository is being developed as a small, reusable open-source toolkit. As of this early release, it is not being represented as a widely adopted dependency or critical infrastructure. We will publish verifiable adoption information—such as package releases, downloads, dependent projects and external contributions—only when those measurements exist.

If you use the toolkit, please share the use case through a GitHub issue or discussion. Real-world feedback and independent contributions will guide its direction.

## License

Original code in this repository is licensed under the [Apache License 2.0](LICENSE). Third-party dependencies and services, if added in the future, remain subject to their own licenses and terms.

## Maintainer

Maintained by the Wendesk team: [github.com/wendesk](https://github.com/wendesk).
