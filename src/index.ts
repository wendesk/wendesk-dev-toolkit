import { randomUUID } from "node:crypto";

/** An application error with a stable machine-readable code. */
export class AppError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly statusCode = 500,
    options?: ErrorOptions
  ) {
    super(message, options);
    this.name = "AppError";
  }
}

export function createRequestId(): string {
  return randomUUID();
}

export type ParseResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: string };

/** Parse a positive safe integer without silently accepting decimals or empty values. */
export function parsePositiveInteger(
  input: string | number,
  maximum = Number.MAX_SAFE_INTEGER
): ParseResult<number> {
  if (!Number.isSafeInteger(maximum) || maximum <= 0) {
    return { ok: false, error: "Maximum must be a positive safe integer." };
  }

  if (typeof input === "string" && input.trim() === "") {
    return { ok: false, error: "Value must not be empty." };
  }

  const value = typeof input === "number" ? input : Number(input);

  if (!Number.isSafeInteger(value) || value <= 0) {
    return { ok: false, error: "Value must be a positive safe integer." };
  }

  if (value > maximum) {
    return { ok: false, error: `Value must not exceed ${maximum}.` };
  }

  return { ok: true, value };
}

export interface Page<T> {
  readonly items: T[];
  readonly total: number;
  readonly limit: number;
  readonly offset: number;
  readonly hasNextPage: boolean;
}

/** Return a page from an in-memory collection. Database pagination belongs in the data adapter. */
export function paginate<T>(
  items: readonly T[],
  limit: number,
  offset = 0
): Page<T> {
  if (!Number.isSafeInteger(limit) || limit <= 0) {
    throw new RangeError("limit must be a positive integer");
  }
  if (!Number.isSafeInteger(offset) || offset < 0) {
    throw new RangeError("offset must be a non-negative integer");
  }

  const pageItems = items.slice(offset, offset + limit);
  return {
    items: pageItems,
    total: items.length,
    limit,
    offset,
    hasNextPage: offset + pageItems.length < items.length
  };
}
