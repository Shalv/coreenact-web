# Coreenact CMS Security Specification

## 1. Data Invariants
1. Public website visitors may only `get` `/site_settings/published`. They may never list collections, read `/site_settings/draft`, read `/site_revisions`, read `/admins`, or write any document.
2. Only verified administrators (`email_verified == true` and either the bootstrapped primary admin `shalvsharma89@gmail.com` or an existing `/admins/{uid}` record) may read `/site_settings/draft`, read `/site_revisions`, or write CMS documents.
3. Document IDs must match `^[a-zA-Z0-9_\-]+$` (1–128 chars). `/site_settings` only allows `published` and `draft`.
4. All timestamps (`updatedAt`, `publishedAt`, `addedAt`) must equal `request.time`.
5. `updatedBy` / `publishedBy` must equal `request.auth.uid`, and `updatedByEmail` / `publishedByEmail` must equal `request.auth.token.email`.
6. No ghost/shadow keys are permitted on any document (`keys().hasOnly(...)` enforced in validation helpers and `affectedKeys().hasOnly(...)` on updates).
7. Admin allowlist (`/admins/{userId}`) can only be mutated by the bootstrapped primary admin (`shalvsharma89@gmail.com`), blocking privilege self-escalation.

## 2. Adversarial Test Matrix ("Dirty Dozen" Payloads)
1. Unauthenticated write to `/site_settings/published` -> `PERMISSION_DENIED`.
2. Signed-in non-admin (`user@example.com`) read of `/site_settings/draft` -> `PERMISSION_DENIED`.
3. Signed-in non-admin write to `/site_settings/draft` -> `PERMISSION_DENIED`.
4. Spoofed admin (`shalvsharma89@gmail.com` with `email_verified: false`) -> `PERMISSION_DENIED`.
5. Self-escalation create `/admins/{attackerUid}` with `role: "admin"` -> `PERMISSION_DENIED`.
6. Shadow field injection (`{ ..., isSuperAdmin: true }`) on `/site_settings/draft` -> `PERMISSION_DENIED`.
7. Spoofed `updatedBy` UID mismatch on `/site_settings/published` -> `PERMISSION_DENIED`.
8. Backdated `updatedAt` timestamp not equal to `request.time` -> `PERMISSION_DENIED`.
9. Status/docId mismatch (`status: "draft"` written to `/site_settings/published`) -> `PERMISSION_DENIED`.
10. Arbitrary collection path write (`/evil_collection/doc1`) -> `PERMISSION_DENIED`.
11. Unauthenticated `list` on `/site_revisions` -> `PERMISSION_DENIED`.
12. Revision mutation (`update` or `delete` on immutable `/site_revisions/{id}`) -> `PERMISSION_DENIED`.
