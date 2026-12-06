# Supabase Development Setup

Phase 2 uses one Supabase project for local development. This repository does not contain project credentials.

## Configure local environment

1. Create a Supabase project named `TarkamPro` on the Free Plan.
2. In the Supabase project dashboard, copy the Project URL and the publishable key (or legacy anon key) intended for browser use.
3. Copy `.env.example` to `.env.local` at the repository root.
4. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local`.
5. Restart the Vite development server.
6. Open `/dev/ui-preview` and use **Uji koneksi** in the Supabase connection panel.

Never use a `service_role` key, an `sb_secret_` key, or a database password in this frontend. All `VITE_` variables are exposed to browser code. `.env.local` is ignored by Git; only the empty template is committed.

## What the connection check proves

The check initializes the shared Supabase client and requests the Supabase Auth health endpoint with the public key. A successful response confirms that the configured project and Auth endpoint are reachable and accepted the key. It does not prove that a database table exists, that table queries are permitted, or that Row Level Security policies are correct.

Phase 2 does not create tables, migrations, or policies. Database and RLS work belongs to Phase 3.
