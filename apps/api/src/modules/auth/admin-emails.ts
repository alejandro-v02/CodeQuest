// There is no admin role in the data model: admins are the emails listed in
// the ADMIN_EMAILS env var (already lowercased by the config loader).
export function isAdminEmail(
  email: string | undefined,
  adminEmails: string[],
): boolean {
  return !!email && adminEmails.includes(email.toLowerCase());
}
