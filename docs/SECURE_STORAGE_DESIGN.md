# Selah secure account storage design

Status: design only. Do not implement private prayer-journal storage until this design is reviewed and the authentication, authorization and recovery tests pass.

## 1. Goals and boundaries

- Give each person an account and keep their study data separated from every other account.
- Support bookmarks, highlights, notes and reading-plan progress across a person's devices.
- Keep prayer-journal content private. It must never be sent to an AI provider, analytics service or logging pipeline by default.
- Preserve the current browser-only experience until a secure account system is ready.
- Never imply that browser local storage is encrypted, backed up or account-private.

## 2. Proposed architecture

Use Supabase Auth for identity and PostgreSQL for account-owned records, accessed through server-side Next.js routes or server actions.

- Authentication: Supabase Auth with email verification, secure session cookies and a clear sign-out flow.
- Database: PostgreSQL tables for profiles, study records, reading-plan progress and (later) encrypted journal entries.
- Authorization: enable Row Level Security (RLS) on every user-owned table. Each read, insert, update and delete policy must require auth.uid() = user_id.
- Server: validate the session and validate all input on the server. Never trust a user_id sent by the browser; derive it from the authenticated session.
- Secrets: keep service-role credentials server-only. Never expose them in public environment variables or browser bundles.
- Transport and storage: HTTPS/TLS in transit and the database provider's encryption-at-rest controls. Backups must be encrypted and retention documented.

The app should use a small data-access layer so UI components do not call database tables directly.

## 2.1 Initial database migration

A starter SQL migration is tracked at `supabase/migrations/0001_study_storage.sql`. It defines account-owned study records and reading-plan progress, enables RLS, and restricts each authenticated user to rows where `user_id = auth.uid()`.

This migration has not been applied to a live Supabase project. Before applying it, review the schema against the selected Supabase project, test the policies with at least two separate test accounts, and confirm backups and deletion behavior. It does not create authentication screens, sessions, API routes, or cloud sync.

## 3. Data ownership model

Every user-owned record has a generated ID, user_id, created_at and updated_at.

Initial tables:
- study_records: passage reference, translation, bookmark state, highlight colour and study note.
- reading_plan_progress: plan ID and completed day numbers.
- profiles: minimal display preferences only; do not copy private journal content here.

Later table:
- journal_entries: encrypted content envelope, encryption version, nonce/IV, key version and timestamps. Do not store plaintext prayer text, titles or search indexes on the server.

RLS must be tested for all CRUD operations, including attempts to access another user's known record ID. Add database constraints and indexes on user_id.

## 4. Prayer-journal encryption

Before implementing the journal, decide and document the recovery model.

Preferred privacy model:
1. Generate a random per-user data-encryption key on the client.
2. Encrypt each journal entry in the browser with authenticated encryption (AES-256-GCM through Web Crypto), using a fresh unique 96-bit nonce for every encryption.
3. Derive a key-encryption key from a separate journal passphrase using a reviewed Argon2id implementation and a unique random salt. Use it only to wrap the random data-encryption key.
4. Store only ciphertext, nonce, salt, algorithm/version metadata and the wrapped data key on the server.
5. Keep plaintext out of server logs, analytics, error reports, URLs and AI prompts.

Recovery trade-off:
- If the journal passphrase is forgotten and no recovery key exists, encrypted entries cannot be recovered. Explain this before a person enables the journal.
- Offer a one-time downloadable recovery key or another carefully reviewed recovery mechanism. Never silently escrow plaintext keys.
- Password reset for the account must not silently decrypt or reset the journal encryption key.
- Changing the journal passphrase should re-wrap the data key, not decrypt and re-encrypt every entry.

Do not invent a custom cryptographic algorithm. Have the implementation reviewed and add test vectors before launch.

## 5. Migration from local storage

The existing selah:personal-study:v1 and selah:reading-progress:v1 data stays device-local until account sync is implemented.

When sync is ready:
- Offer an explicit import preview and user confirmation.
- Upload only the selected records to the authenticated user's account.
- Resolve duplicates deterministically using record IDs and updated_at; never silently overwrite newer data.
- Verify the imported counts and content before offering local-data deletion.
- Keep an export path so users can retrieve their study data.

Do not migrate local notes into the private journal automatically.

## 6. Required security tests before journal launch

- Unauthenticated requests cannot read or mutate user records.
- User A cannot read, update or delete User B's records, including by guessing IDs or changing request payloads.
- RLS is enabled and tested for every user-owned table and every CRUD operation.
- Service-role keys never appear in client bundles, source maps or logs.
- Journal ciphertext can be decrypted only with the correct key; modified ciphertext fails authentication.
- Nonces are never reused with the same AES-GCM key.
- Account password reset does not destroy or silently reset journal encryption.
- Sign-out clears in-memory plaintext and encryption keys from the active app session.
- Error tracking, analytics and AI integrations never receive journal content.
- Backup, retention, account deletion and recovery procedures are documented and tested.

## 7. Delivery sequence

1. Select and configure the authentication/database project.
2. Create schema and RLS policies for study records and reading-plan progress.
3. Add server-side session validation and typed data-access functions.
4. Add account sign-up, sign-in, sign-out and account deletion flows.
5. Implement explicit local-data import/export and cross-device sync.
6. Complete threat-model review and independent security review.
7. Only then implement the encrypted private prayer journal.

## 8. Current implementation boundary

The existing study library and reading plans use browser local storage on one device. A validated JSON export/import flow is available for manual backups; it merges imported records and reading progress rather than silently replacing local data. Backup files contain readable notes and are not encrypted. The app is still a prototype, not secure account storage. This document is a proposed design, not proof that authentication, encryption, RLS or cloud backups have been implemented.
