import "server-only";

/** A database or network failure. Never shown to users as-is. */
export class InfrastructureError extends Error {
  constructor(operation: string, cause: unknown) {
    super(`Infrastructure failure during ${operation}`, { cause });
    this.name = "InfrastructureError";
  }
}
