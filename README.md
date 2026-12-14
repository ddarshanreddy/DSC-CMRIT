<<<<<<< HEAD
# Developer Student Community (DSC CMRIT) - Project Foundation

Foundational setup for the Developer Student Community club website built with Next.js (App Router), TypeScript, Tailwind CSS, and Supabase.

---

## 1. Stack and Installed Versions

The following core runtime and developer dependencies are installed:

### Core Framework & Language
- **Next.js**: `16.4.6` (App Router)
- **React**: `19.3.0`
- **React DOM**: `19.3.0`
- **TypeScript**: `^5`

### Styling & CSS
- **Tailwind CSS**: `4.3.3`
- **@tailwindcss/turbopack**: `4.3.3`

### UI Primitives & Utilities
- **@radix-ui/react-accordion**: `^1.3.1`
- **@radix-ui/react-dialog**: `^1.3.1`
- **lucide-react**: `^1.84.0`
- **clsx**: `^2.1.1`
- **tailwind-merge**: `^3.7.1`
- **class-variance-authority**: `^0.7.1`

### Form Management & Validation
- **react-hook-form**: `^7.92.0`
- **@hookform/resolvers**: `^7.0.9`
- **zod**: `^4.6.7`

### Backend & Database Client
- **@supabase/supabase-js**: `^2.119.2`
- **@supabase/ssr**: `^0.12.7`

### Development & Tooling
- **supabase** (CLI): `^3.4.0`
- **eslint**: `^9`
- **eslint-config-next**: `16.4.6`
- **@types/node**: `^20`
- **@types/react**: `^19`
- **@types/react-dom**: `^19`

---

## 2. Install and Run Commands

Execute the following commands in the project root:

- **Install dependencies**:
  ```bash
  npm install
  ```

- **Run development server**:
  ```bash
  npm run dev
  ```
  Starts local dev server at [http://localhost:3000](http://localhost:3000).

- **Lint code**:
  ```bash
  npm run lint
  ```
  Runs ESLint with Next.js configuration.

- **Typecheck**:
  ```bash
  npm run typecheck
  ```
  Runs TypeScript compiler check (`tsc --noEmit`).

- **Build for production**:
  ```bash
  npm run build
  ```
  Compiles and bundles the application for deployment.

- **Start production server**:
  ```bash
  npm start
  ```
  Starts the compiled production build.

---

## 3. Supabase Setup & Environment Variables

### Creating a Supabase Project
1. Log in to your [Supabase Dashboard](https://supabase.com/dashboard).
2. Click **New Project**, select your organization, name the project, and configure a secure database password.
3. Once provisioned, navigate to **Project Settings** -> **API**.
4. Retrieve the following credentials:
   - **Project URL**: Found under "Project URL"
   - **Publishable Key**: Found under "Project API keys" -> `anon` / `public`
5. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
6. Populate `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-or-anon-key
   ```
   > **Note**: Projects using the legacy API key format can use their `anon` public key as the publishable value.

### Important: Database, Storage, and Auth Configuration
- Installing `@supabase/supabase-js` and `@supabase/ssr` provides the client SDKs only. It **does NOT** automatically create tables, storage buckets, or authentication schemas.
- Tables, storage buckets (e.g. for event banners/gallery), and authentication providers must be created and configured in the Supabase Dashboard or via database migrations.

### Local Supabase Development
- Local development using the Supabase CLI (`npx supabase start`) requires **Docker** running on your machine.
- Running Supabase locally is optional; you may develop directly against a hosted Supabase project during development.

---

## 4. Future Security Checklist

Before implementing features or launching public-facing forms, ensure the following security best practices are enforced:

- [ ] **Row Level Security (RLS)**: Enable RLS on every table created in Supabase (`ALTER TABLE <table_name> ENABLE ROW LEVEL SECURITY;`) and write explicit access policies.
- [ ] **Private Contact Messages**: Restrict read access on contact form submissions strictly to authenticated administrators. Never expose public `SELECT` policies on contact submissions.
- [ ] **Restricted Admin Writes & Uploads**: Verify that write operations (events, announcements, blogs) and file storage uploads (gallery images, flyers) require authenticated admin role verification.
- [ ] **Server-Side Input Validation**: Always validate form submissions on the server using Zod schemas inside Server Actions or Route Handlers before touching the database. Never rely solely on client-side validation.
- [ ] **Spam & Rate-Limiting**: Implement bot protection (e.g. Cloudflare Turnstile) and IP/user rate-limiting before deploying the public contact form to prevent spam and abuse.
- [ ] **Environment Variable Safeguards**: Never expose secret/service-role keys (`SUPABASE_SERVICE_ROLE_KEY`) in client bundles or `NEXT_PUBLIC_*` environment variables.
=======
# DSC-CMRIT
🚀 Developers' Club CMRIT is a vibrant tech community for passionate coders, creators, and innovators. Explore exciting projects, events, hackathons, achievements, and opportunities while learning, building, collaborating, and growing together. 💻✨
>>>>>>> 14cf3b3ace0696f707da4a7bd14633e3c60e6e83
