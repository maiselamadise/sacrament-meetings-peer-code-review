This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Soweto Ward Sacrament Meeting Planner

### Accounts
Go to `/signup` to create a login. Accounts are saved in the Neon/Postgres database (`DATABASE_URL`) with bcrypt-hashed
passwords; the `users` and `reminders` tables are created automatically on first use. After signing up you are signed in
and sent to `/dashboard`.

Required environment variables: `DATABASE_URL` and `AUTH_SECRET` (generate with `npx auth secret`).

Optional: a fixed owner account that works without the database. Set `OWNER_EMAIL` and `OWNER_PASSWORD_HASH`
(`node scripts/gen-owner-password.js "YourPassword!"`).

### Reminders
Signed-in users can add, complete and delete reminders at `/reminders`; due and overdue items show on the dashboard.

### Hymns
`lib/hymns.ts` holds the hymn book data used by the `/hymns` page and the meeting form autocomplete. It is a starter
selection; add more hymns or books there.
