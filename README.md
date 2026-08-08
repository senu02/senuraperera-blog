# Amber Journal — Next.js + Supabase Blog

A full blog with a public site (Home, Blogs, Contact) and a password-protected
admin panel for creating, editing, and deleting posts — powered by Supabase.

See the step-by-step setup walkthrough in the chat response, or follow this
short version:

1. Create a free project at supabase.com
2. Run `supabase/schema.sql` in the Supabase SQL Editor
3. Create yourself an admin user under Authentication -> Users (disable "Auto
   confirm" off, i.e. leave email confirmation ON is fine, just set a password)
4. Copy `.env.local.example` to `.env.local` and fill in your Supabase URL + anon key
5. `npm install`
6. `npm run dev` — visit http://localhost:3000 and http://localhost:3000/admin
7. Deploy to Vercel: push to GitHub, import at vercel.com, add the same two
   env vars in the Vercel project settings, deploy.
