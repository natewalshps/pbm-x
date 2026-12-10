# Environment variables

Create a `.env` file in the project root (gitignored) with:

```
# Generate with: openssl rand -base64 32
PAYLOAD_SECRET=

# Local dev uses SQLite by default (file:./payload.db). For Vercel, point this at a
# hosted Postgres/libSQL/Turso database instead and swap the db adapter in
# src/payload.config.ts from @payloadcms/db-sqlite to @payloadcms/db-postgres.
DATABASE_URI=file:./payload.db

# Absolute path to the Obsidian vault the sync script reads from.
# Moved to OneDrive sync as of 2026-11-01 — update if it moves again.
VAULT_PATH=/Users/nathan_walsh@optum.com/Library/CloudStorage/OneDrive-UHG/Obsidian Vault

# Base URL this app is served from (used for admin/API links).
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```
