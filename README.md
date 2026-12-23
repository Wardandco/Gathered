# Gathered by Ward & Co.

A private family kitchen app built with Next.js and Supabase.

## Local setup

1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your Supabase Project URL and publishable key to `.env.local`.
5. Run `npm run dev` and open http://localhost:3000.

## Supabase setup

The app expects the existing Gathered database tables and row-level security policies for `households`, `household_members`, and `inventory_items`. The current update preserves those queries and does not require a database migration. Never put a Supabase secret/service-role key in a `NEXT_PUBLIC_` variable or commit it to GitHub.

## Current features

- Email/password sign-in and account creation.
- Household creation and shared fridge/freezer/pantry inventory.
- Cookbook with 50 family-friendly recipes, ingredients, instructions, prep-ahead notes, storage guidance, food images, grocery mappings, and protein/fiber estimates.
- Weekly meal planner.
- Grocery list generated from planned recipes, with custom items and check-off controls.
- Sunday prep checklist and food-safety reminders.

## Data storage note

Authentication and kitchen inventory continue to use Supabase. The new meal plan, prep checklist, and custom grocery items are currently saved in browser local storage on the device being used. They are not yet synced between household members or devices. Recipe content is bundled with the app. A future database step can make these features household-shared and add the complete nutrition panel and expanded recipe library.
