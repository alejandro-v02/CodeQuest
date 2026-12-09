// A token signed before the password changed belongs to a session that the
// reset is meant to close (for example, on a lost phone). `iat` is in seconds.
export function isTokenStale(
  issuedAt: number | undefined,
  passwordChangedAt: Date | null,
): boolean {
  if (!passwordChangedAt) {
    return false;
  }
  return (issuedAt ?? 0) < Math.floor(passwordChangedAt.getTime() / 1000);
}
