# NYV Firestore Security Specification

## 1. Data Invariants
1. A `/users/{userId}` document may only be read (`get`), created, updated, or deleted by the verified authenticated owner (`request.auth.uid == userId && request.auth.token.email_verified == true`) or a verified admin (`isAdmin()`). Blanket `list` queries on `/users` are strictly denied to prevent PII scraping.
2. Self-assigned privilege escalation is impossible: `role` on `/users/{userId}` is permanently locked to `'member'`, and `uid`, `email`, and `createdAt` are immutable after creation.
3. All array fields (`savedUniversityIds`, `joinedHubIds`, `supportedBillIds`, `concernedBillIds`) are bounded to `<= 30` string items, and `interests` is bounded to `<= 10` items. Profile `photoUrl` is bounded to `<= 512` characters and restricted to `""`, `"local:uploaded"`, or valid `http(s)://` URLs. Under-18 (`ageGroup == 'under_18'`) profiles cannot store any phone number (`phone == ''`).
4. A `/policyComments/{commentId}` document may only be created by a verified authenticated user whose `authorUid` strictly matches `request.auth.uid`, with `createdAt == request.time`, and may only be deleted by its author or a verified admin. When `ageGroup == 'under_18'`, `authorName` MUST equal `'Өсвөр үеийн оролцогч (-18)'` to protect minor identity in public lists.
5. Admin access (`isAdmin()`) requires BOTH a verified email matching the bootstrapped admin account (`request.auth.token.email == 'setsenbno@gmail.com' && request.auth.token.email_verified == true`) OR an existing `/admins/$(request.auth.uid)` record.
6. `/portalContent/{recordId}` is publicly readable (`get`, `list`) for live content rendering, and writable (`create`, `update`, `delete`) strictly by `isAdmin()` with `updatedAt == request.time`, `updatedBy == request.auth.uid`, and valid bounded fields.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Yield PERMISSION_DENIED)
1. Unauthenticated `get` on `/users/user_1`.
2. Authenticated non-admin user `user_2` reading `/users/user_1` (PII leak test).
3. Authenticated non-admin user running `list` query on `/users` collection.
4. Creating `/users/user_1` with `role: "admin"` (privilege escalation).
5. Creating `/users/user_1` with `uid: "user_2"` (identity spoofing).
6. Creating `/users/user_1` with extra shadow field `isVerified: true` (shadow field injection).
7. Updating `/users/user_1` with `photoUrl` exceeding 512 bytes, `javascript:` scheme, or `interests` of 11 items.
8. Updating `/users/user_1` with `ageGroup: 'under_18'` and non-empty `phone`, modified `email`, or `savedUniversityIds` of 31 elements.
9. Unverified email user (`email_verified: false`) writing to `/users/user_1` or claiming admin email.
10. Minor (`ageGroup: 'under_18'`) creating `/policyComments/c1` with a real `authorName` instead of `'Өсвөр үеийн оролцогч (-18)'`.
11. Non-admin user creating, updating, or deleting `/portalContent/hub_1`.
12. Non-admin deleting `/policyComments/c1` authored by another user.
