export interface SecurityTestCase {
  name: string;
  path: string;
  operation: "get" | "list" | "create" | "update" | "delete";
  auth: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: "ALLOW" | "PERMISSION_DENIED";
}

export const DIRTY_DOZEN_SECURITY_CASES: SecurityTestCase[] = [
  {
    name: "Unauthenticated write to published site config",
    path: "/site_settings/published",
    operation: "update",
    auth: null,
    payload: { status: "published", version: 2 },
    expected: "PERMISSION_DENIED",
  },
  {
    name: "Signed-in non-admin reads unpublished draft",
    path: "/site_settings/draft",
    operation: "get",
    auth: { uid: "user-1", email: "visitor@example.com", email_verified: true },
    expected: "PERMISSION_DENIED",
  },
  {
    name: "Signed-in non-admin writes draft",
    path: "/site_settings/draft",
    operation: "create",
    auth: { uid: "user-1", email: "visitor@example.com", email_verified: true },
    payload: { status: "draft", version: 1 },
    expected: "PERMISSION_DENIED",
  },
  {
    name: "Unverified admin email spoof attack",
    path: "/site_settings/draft",
    operation: "get",
    auth: { uid: "spoof-1", email: "shalvsharma89@gmail.com", email_verified: false },
    expected: "PERMISSION_DENIED",
  },
  {
    name: "Non-admin self-escalation to admins collection",
    path: "/admins/user-1",
    operation: "create",
    auth: { uid: "user-1", email: "visitor@example.com", email_verified: true },
    payload: { uid: "user-1", email: "visitor@example.com", role: "admin" },
    expected: "PERMISSION_DENIED",
  },
  {
    name: "Shadow field injection on site_settings",
    path: "/site_settings/draft",
    operation: "update",
    auth: { uid: "admin-1", email: "shalvsharma89@gmail.com", email_verified: true },
    payload: { status: "draft", version: 2, ghostField: true },
    expected: "PERMISSION_DENIED",
  },
  {
    name: "Spoofed updatedBy UID mismatch",
    path: "/site_settings/published",
    operation: "update",
    auth: { uid: "admin-1", email: "shalvsharma89@gmail.com", email_verified: true },
    payload: { status: "published", version: 2, updatedBy: "other-uid" },
    expected: "PERMISSION_DENIED",
  },
  {
    name: "Client-forged updatedAt timestamp",
    path: "/site_settings/published",
    operation: "update",
    auth: { uid: "admin-1", email: "shalvsharma89@gmail.com", email_verified: true },
    payload: { status: "published", version: 2, updatedAt: "2020-01-01T00:00:00Z" },
    expected: "PERMISSION_DENIED",
  },
  {
    name: "Document ID and status mismatch",
    path: "/site_settings/published",
    operation: "create",
    auth: { uid: "admin-1", email: "shalvsharma89@gmail.com", email_verified: true },
    payload: { status: "draft", version: 1 },
    expected: "PERMISSION_DENIED",
  },
  {
    name: "Arbitrary collection write denied by default catch-all",
    path: "/unmanaged_collection/item1",
    operation: "create",
    auth: { uid: "admin-1", email: "shalvsharma89@gmail.com", email_verified: true },
    payload: { hello: "world" },
    expected: "PERMISSION_DENIED",
  },
  {
    name: "Non-admin list query on site_revisions",
    path: "/site_revisions",
    operation: "list",
    auth: { uid: "user-1", email: "visitor@example.com", email_verified: true },
    expected: "PERMISSION_DENIED",
  },
  {
    name: "Overwrite of immutable site_revision snapshot",
    path: "/site_revisions/rev-1",
    operation: "update",
    auth: { uid: "admin-1", email: "shalvsharma89@gmail.com", email_verified: true },
    payload: { summary: "tampered" },
    expected: "PERMISSION_DENIED",
  },
];
