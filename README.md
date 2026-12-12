# Smart Campus Navigation and Directory System

A Next.js starter application for the Holy Cross of Davao College campus navigation project.

## Included
- Responsive HCDC-inspired public website
- Home, Campus Map & Directory, About, Contact
- Search and category filtering for the supplied HCDC building list
- Uses the campus map image supplied by the user (`public/hcdc-campus-map.jpg`)
- Clicking a building in the list or its map area highlights the matching region and adds a pulsing location marker
- Map/directory view toggle and selected-location details
- Contact page with the supplied address, phone, email, and weekly office hours
- Supabase client integration
- Admin dashboard with create, read, update, delete for buildings, categories, and facilities
- Supabase SQL schema, relationships, and starter RLS policies
- Email/password sign-in page

## Requirements
- Node.js 20.9+
- A Supabase project

## Run locally
1. Extract the ZIP.
2. Open the project folder in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Add your Supabase Project URL and anon/public key.
6. In Supabase SQL Editor, run `supabase/schema.sql`.
7. Run `npm run dev` and open http://localhost:3000.

## Important setup notes
- The campus map image is based on the map supplied for this project. Verify all locations, floor details, and office information with the school before public deployment.
- Demo records are shown when Supabase is not configured. In demo mode, changes are temporary and are not saved to a database.
- Create a user in Supabase Authentication. Then insert a matching row into `public.profiles` with role `admin` (see comments at the bottom of `supabase/schema.sql`).
- The sample Admin page is a development starter. Before deployment, enforce admin-only access server-side, add protected route checks, and review all RLS policies.
- Supabase Auth sign-in is included. For a production project, use Supabase's recommended server-side auth integration for Next.js and add password reset, email verification, and session handling.
- The contact page saves messages to the `messages` table when Supabase is connected.
- Update the school contact details and office hours with verified official information.

## Data model
- `profiles` belongs to Supabase Auth users.
- `buildings` has many `facilities`.
- `categories` has many `facilities`.
- `facilities` belongs to one building and one category.
- `messages` optionally belongs to a user.

## Suggested next improvements
- Upload an official campus map image and add precise clickable coordinates for each facility.
- Add floor-level indoor maps and accessible route information.
- Add admin management for messages and user roles.
- Add audit logs and stronger production authentication.
