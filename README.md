# Velora Real Estate

A full-stack real estate marketplace built with Next.js 16, featuring multi-role dashboards, property management, image uploads, and an approval workflow.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router, Turbopack) |
| **Language** | TypeScript 5 |
| **UI** | React 19, Tailwind CSS 4, shadcn/ui, Framer Motion |
| **Auth** | Clerk (multi-role: USER, AGENT, ADMIN) |
| **Database** | PostgreSQL (Neon) with Prisma ORM 7 |
| **Storage** | Cloudinary (image uploads) |
| **Validation** | Zod + @t3-oss/env-nextjs |
| **Icons** | Lucide React |
| **Deployment** | Vercel |

## Features

### Public Pages
- **Homepage** — Hero section, featured listings, value proposition
- **Property Listings** — Browse and filter properties by category (Residential / Commercial / Rental)
- **Property Detail** — Full property view with image gallery, details, and inquiry form
- **Favorites** — Save and manage favorite properties (authenticated users)
- **About / Contact / Privacy / Terms** — Static informational pages

### User Dashboard (`/dashboard/user`)
- View saved favorites
- Manage inquiries sent to agents
- Edit profile (name, avatar)

### Agent Dashboard (`/dashboard/agent`)
- **My Listings** — Table view of all properties with status badges and action buttons
- **Create Listing** — Multi-step form with category-specific fields (residential, commercial, rental)
- **Edit Listing** — Pre-populated form for updating existing properties
- **Image Upload** — Drag-and-drop image uploader with Cloudinary integration, primary image selection
- **Submit for Review** — Send listings to admin for approval
- **Delete Listing** — Remove properties with confirmation

### Admin Dashboard (`/dashboard/admin`)
- **Approvals** — Review pending listings, approve or reject with reason
- **Users** — View all users, change roles (USER → AGENT → ADMIN)
- **Inquiries** — Monitor all user inquiries across properties

### Property Categories
- **Residential** — Beds, baths, sqft, year built, lot size, property type (House/Apartment/Condo/Townhouse)
- **Commercial** — Sqft, lease type (NNN/Gross/Modified), zoning, parking spaces, year built
- **Rental** — Monthly rent, deposit, lease duration, furnished status, available from date

### Listing Statuses
- `DRAFT` — Saved but not submitted
- `PENDING` — Submitted, awaiting admin review
- `APPROVED` — Live and visible to public
- `REJECTED` — Declined by admin (with reason)

## Project Structure

```
realestate/
├── app/
│   ├── (public routes)
│   │   ├── page.tsx              # Homepage
│   │   ├── listings/             # Browse listings
│   │   ├── listings/[id]/        # Property detail
│   │   ├── favorites/            # Saved properties
│   │   ├── about/ contact/ privacy/ terms/
│   │   └── sign-in/ sign-up/     # Clerk auth pages
│   ├── dashboard/
│   │   ├── user/                 # User dashboard
│   │   ├── agent/                # Agent dashboard
│   │   │   ├── create/           # Create listing form
│   │   │   ├── edit/[id]/        # Edit listing form
│   │   │   └── listings/         # My listings table
│   │   └── admin/                # Admin dashboard
│   │       ├── approvals/        # Review queue
│   │       └── users/            # User management
│   ├── api/
│   │   ├── upload/route.ts       # Cloudinary image upload
│   │   ├── clerk/webhook/route.ts # Clerk user sync
│   │   └── keep-alive/route.ts   # Neon DB connection keep-alive
│   ├── actions.ts                # Server actions (CRUD, auth, inquiries)
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Tailwind + custom styles
├── components/
│   ├── ui/                       # shadcn/ui primitives
│   ├── navbar.tsx                # Site navigation
│   ├── footer.tsx                # Site footer
│   ├── logo.tsx                  # Brand logo
│   ├── property-card.tsx         # Listing card component
│   ├── property-form.tsx         # Create/edit listing form
│   ├── edit-property-form.tsx    # Edit form wrapper (client-side ID binding)
│   ├── image-uploader.tsx        # Cloudinary image upload with preview
│   ├── listing-actions.tsx       # Delete/submit/edit action buttons
│   ├── approval-actions.tsx      # Admin approve/reject buttons
│   ├── favorite-button.tsx       # Toggle favorite
│   ├── inquiry-form.tsx          # Contact agent form
│   ├── profile-form.tsx          # User profile editor
│   ├── role-dropdown.tsx         # Admin role changer
│   └── status-badge.tsx          # Status color badges
├── lib/
│   ├── db/                       # Database access layer
│   │   ├── property.ts           # Property CRUD operations
│   │   ├── user.ts               # User management
│   │   ├── favorite.ts           # Favorites
│   │   ├── inquiry.ts            # Inquiries
│   │   └── admin.ts              # Admin operations
│   ├── generated/prisma/         # Prisma client (auto-generated)
│   ├── auth.ts                   # Clerk auth helpers + role guards
│   ├── cloudinary.ts             # Cloudinary SDK config
│   ├── env.ts                    # Type-safe env validation (Zod)
│   ── utils.ts                  # Shared utilities
── prisma/
│   ├── schema.prisma             # Database schema (8 models, 6 enums)
│   └── seed.ts                   # Demo data (12 properties, 3 users)
├── public/                       # Static assets
├── styles/                       # Additional styles
├── types/                        # TypeScript type definitions
├── .env.example                  # Environment variable template
├── components.json               # shadcn/ui config
├── next.config.ts                # Next.js config (image domains)
├── prisma.config.ts              # Prisma config
├── proxy.ts                      # Clerk middleware
└── tsconfig.json                 # TypeScript config
```

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database (Neon recommended)
- Clerk account
- Cloudinary account

### Environment Setup

1. Copy the environment template:
   ```bash
   cp .env.example .env
   ```

2. Fill in the variables:

   | Variable | Description |
   |----------|-------------|
   | `DATABASE_URL` | PostgreSQL connection string (use Neon pooled URL) |
   | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
   | `CLERK_SECRET_KEY` | Clerk secret key |
   | `CLERK_WEBHOOK_SIGNING_SECRET` | Clerk webhook secret (for user sync) |
   | `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
   | `CLOUDINARY_API_KEY` | Cloudinary API key |
   | `CLOUDINARY_API_SECRET` | Cloudinary API secret |
   | `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Google Maps key (optional) |
   | `NEXT_PUBLIC_SITE_URL` | Production URL (optional) |

3. Install dependencies:
   ```bash
   npm install
   ```

4. Generate Prisma client:
   ```bash
   npx prisma generate
   ```

5. Push schema to database:
   ```bash
   npx prisma db push
   ```

6. Seed demo data (optional):
   ```bash
   npx prisma db seed
   ```

7. Start the dev server:
   ```bash
   npm run dev
   ```

8. Open [http://localhost:3000](http://localhost:3000)

### Demo Accounts

After seeding, these accounts are available:

| Role | Email | Clerk ID |
|------|-------|----------|
| Agent | arjun@velora.com | `clerk_demo_arjun_001` |
| Agent | priya@velora.com | `clerk_demo_priya_002` |
| Admin | admin@velora.com | `clerk_demo_admin_003` |

Create matching Clerk accounts with these emails, then assign roles via the admin dashboard or by updating the `role` field directly in the database.

## Database Schema

### Models

| Model | Description |
|-------|-------------|
| `User` | Authenticated users with role-based access |
| `Property` | Core property data (title, price, location, status) |
| `PropertyDetails` | Polymorphic details container (one-to-one with Property) |
| `ResidentialDetails` | Beds, baths, sqft, year built, lot size |
| `CommercialDetails` | Sqft, lease type, zoning, parking |
| `RentalDetails` | Monthly rent, deposit, lease duration, furnished |
| `Image` | Property images with Cloudinary URLs and ordering |
| `Favorite` | User-property favorites (many-to-many) |
| `Inquiry` | User messages to property agents |

### Enums

- `Role`: USER, AGENT, ADMIN
- `PropertyCategory`: RESIDENTIAL, COMMERCIAL, RENTAL
- `PropertyStatus`: DRAFT, PENDING, APPROVED, REJECTED
- `ResidentialType`: HOUSE, APARTMENT, CONDO, TOWNHOUSE
- `CommercialLeaseType`: NNN, GROSS, MODIFIED
- `RentalFurnished`: FURNISHED, UNFURNISHED, SEMI_FURNISHED

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Production build (TypeScript + compilation) |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npx prisma generate` | Generate Prisma client |
| `npx prisma db push` | Sync schema to database |
| `npx prisma studio` | Open Prisma Studio GUI |
| `npx prisma db seed` | Seed demo data |

## Deployment

### Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add all environment variables from `.env`
4. Deploy

### Environment Variables for Production

Set these in Vercel's environment settings:

- `DATABASE_URL` — Use Neon's pooled connection string
- `CLERK_SECRET_KEY` — From Clerk production instance
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` — From Clerk production instance
- `CLERK_WEBHOOK_SIGNING_SECRET` — From Clerk webhook settings
- `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` — From Cloudinary dashboard
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` — From Cloudinary dashboard
- `NEXT_PUBLIC_SITE_URL` — Your Vercel deployment URL

### Database

Use [Neon](https://neon.tech) for serverless PostgreSQL:
- Enable connection pooling (required for serverless functions)
- Use the pooled connection string in `DATABASE_URL`
- The `/api/keep-alive` route prevents cold starts

## Architecture Notes

### Server Actions
All mutations use Next.js server actions defined in `app/actions.ts`. Server functions are defined at module level in server components — inline arrow functions with `"use server"` inside JSX are not used (incompatible with Next.js 16).

### Role-Based Access
- `requireRole()` in `lib/auth.ts` guards server components and actions
- Middleware in `proxy.ts` handles route-level auth redirects
- Clerk webhooks sync users to the database on sign-up/sign-in

### Image Upload Flow
1. Client selects file → `ImageUploader` component
2. File sent to `/api/upload` route (server-side Cloudinary upload)
3. Cloudinary returns URL + public ID
4. URL stored in component state, submitted with listing form
5. Server action saves image records to database

### Type Safety
- `@t3-oss/env-nextjs` + Zod validates all environment variables at startup
- Prisma generates fully typed client in `lib/generated/prisma/`
- All server actions return typed result objects with `error?` and `success?` fields

## License

Private — All rights reserved.
