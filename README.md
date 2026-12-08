# Wendesk Developer Toolkit

Reusable, framework-agnostic TypeScript utilities for SaaS application developers.

> **Status:** Early-stage starter toolkit. APIs may change before a stable release. Review and test every component before production use.

## Why this project exists

SaaS teams repeatedly implement the same foundational concerns: safe configuration, request correlation, pagination, input validation and predictable error handling. This repository collects small, dependency-light utilities and examples that can be adopted independently.

## Scope

- Typed application errors with stable error codes.
- Request and correlation ID helpers.
- Safe environment configuration parsing.
- Cursor/offset pagination primitives.
- Framework-neutral examples that can be adapted to Node.js services.

This project is independent developer tooling. It does not contain Wendesk's proprietary CRM source code, customer data, credentials, production configuration or internal business logic.

## Requirements

- Node.js 20+
- TypeScript 5.4+
- ESM

## Quick start

Clone the repository and install the development dependencies once a package manifest is published. The initial source examples are intentionally dependency-free and can be copied into an existing TypeScript project.

```ts
import { createAppError, createRequestId, parsePositiveInteger } from "./src/index.js";

const requestId = createRequestId();
const pageSize = parsePositiveInteger("25", 100);

if (!pageSize.ok) {
  throw createAppError("INVALID_PAGE_SIZE", "Page size must be a positive integer.");
}

console.log({ requestId, pageSize: pageSize.value });
```

## Design principles

1. **Small surface area:** each utility should solve one well-defined problem.
2. **Explicit failure:** return typed results or throw documented errors; do not silently coerce invalid input.
3. **No hidden infrastructure:** no database, network, telemetry or external service is contacted by these helpers.
4. **Tenant awareness:** examples should make security boundaries explicit without pretending a helper alone provides isolation.
5. **Testability:** deterministic functions and dependency injection are preferred.

## Repository layout

- `src/` — reusable TypeScript utilities.
- `examples/` — small integration examples.
- `tests/` — tests and test guidance.
- `docs/` — design notes and usage guidance.

## Security

Never commit API keys, access tokens, customer data, private keys or production environment files. See [SECURITY.md](SECURITY.md) for reporting guidance. These examples are not a substitute for application-level authorization, validation or security review.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md), include tests for behavior changes, and keep changes focused.

## License

Apache-2.0. See [LICENSE](LICENSE).

## Maintainer

Maintained by the Wendesk team: https://github.com/wendesk
