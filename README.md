# sadabshadman.com

Personal portfolio of **Sadab Shadman**, full-stack web developer in Dhaka.

Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4,
Motion and Lucide icons.

## What's inside

| Section | Source of the content |
|---|---|
| Hero, About, Skills, Experience | `src/content/profile.ts` |
| Selected work | `src/content/profile.ts`, with live stars, forks and update dates from the GitHub API |
| On GitHub | Live from the GitHub API (`src/lib/github.ts`), cached for an hour |
| Contact form | `src/app/api/contact/route.ts`, sends email through [Resend](https://resend.com) |

Everything on the page comes from the public GitHub profile and repository READMEs. To change any
text, edit `src/content/profile.ts`; you don't need to touch the components.

### Add your photo

1. Save a square or portrait photo as `public/portrait.jpg` (at least 600 px wide).
2. In `src/content/profile.ts`, set `portrait: "/portrait.jpg"`.

Until then the hero shows a monogram placeholder.

### GitHub data and fallbacks

- `getGitHubData()` fetches your profile, repositories and contribution calendar, and caches the
  result for an hour (`"use cache"` + `cacheLife("hours")`). The homepage stays static and fast.
- Without `GITHUB_TOKEN`, it uses the public API (60 requests an hour) and a public mirror for the
  contribution calendar. With a token, it calls GitHub's GraphQL API directly.
- If GitHub can't be reached, the site shows the snapshot in `src/content/github-snapshot.json`
  and says so under the activity section. Refresh the snapshot occasionally if you like.

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values you need
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build` (production build), `npm start` (serve the build), `npm run lint`.

## Environment variables

| Name | Required | What it does |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL, e.g. `https://sadabshadman.com`. Used for SEO tags, the sitemap and share images. |
| `GITHUB_TOKEN` | Optional | Raises the GitHub rate limit and loads contributions directly. A fine-grained token with **no permissions** is enough (public data only). |
| `RESEND_API_KEY` | For the contact form | Without it, the form tells visitors to email you directly. |
| `CONTACT_TO_EMAIL` | Optional | Inbox that receives messages. Defaults to the email in `profile.ts`. |
| `CONTACT_FROM_EMAIL` | For the contact form | Sender on a domain verified in Resend, e.g. `Portfolio <hello@sadabshadman.com>`. |

Secrets are only read on the server. Never prefix them with `NEXT_PUBLIC_`, and never commit
`.env.local` (it's in `.gitignore`).

## Deploy to Vercel (recommended)

1. Push this folder to a new GitHub repository:
   ```bash
   git init -b main
   git add .
   git commit -m "Portfolio site"
   git remote add origin https://github.com/shadman-Browncheez/portfolio.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new), import the repository and keep the detected
   Next.js settings.
3. Under **Settings > Environment Variables**, add the variables from the table above for the
   Production environment, then redeploy.
4. Open the `*.vercel.app` URL and check every section, the theme toggle and the contact form.

## Connect your custom domain

1. In the Vercel project, open **Settings > Domains** and add `sadabshadman.com`. Vercel will
   offer to add `www.sadabshadman.com` too and redirect one to the other; accept it.
2. Vercel then shows the DNS records to create. At the time of writing they are:

   | Type | Name | Value |
   |---|---|---|
   | A | `@` | `76.76.21.21` |
   | CNAME | `www` | `cname.vercel-dns.com` |

   Always use the exact values Vercel shows for your project, since they can differ.
3. Add those records at your domain registrar's DNS settings (for Hostinger: hPanel > Domains >
   your domain > DNS / Nameservers > DNS records). Remove any old `A` or `CNAME` records for `@`
   and `www` that point elsewhere, but **keep MX and TXT records** you use for email.
4. Wait for DNS to propagate (usually minutes, up to 48 hours). Vercel shows "Valid
   Configuration" when it's done.
5. HTTPS is automatic: Vercel issues and renews a Let's Encrypt certificate once DNS resolves. The
   site also sends an HSTS header, so browsers will always use HTTPS.
6. Set `NEXT_PUBLIC_SITE_URL=https://sadabshadman.com` in Vercel and redeploy, so canonical URLs
   and share images use your domain.

### Contact form email (Resend)

1. Create a free account at [resend.com](https://resend.com) and add `sadabshadman.com` under
   **Domains**.
2. Add the DNS records Resend shows (SPF, DKIM) at your registrar, next to the Vercel records.
3. Create an API key and set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (e.g.
   `Portfolio <hello@sadabshadman.com>`) and `CONTACT_TO_EMAIL` in Vercel. Redeploy.
4. Send yourself a test message from the live site.

### Check the share preview

After the domain is live, paste the URL into
[opengraph.xyz](https://www.opengraph.xyz) or LinkedIn's
[Post Inspector](https://www.linkedin.com/post-inspector/) to see the preview card.

## Other hosts

The site needs a Node.js runtime for the contact form and the hourly GitHub refresh.

- **Netlify**: import the repository; Netlify detects Next.js and installs its runtime
  automatically. Add the same environment variables, then add the domain under
  **Domain management**.
- **Any Node.js host** (including Hostinger's Node.js hosting or a VPS): run `npm ci`,
  `npm run build`, then `npm start` (port 3000 by default, or set `PORT`). Put it behind HTTPS.

## Project structure

```
src/
  app/
    layout.tsx            fonts, metadata, theme script, JSON-LD
    page.tsx              the one-page layout
    api/contact/route.ts  contact form endpoint
    opengraph-image.tsx   generated share image (also twitter-image.tsx)
    icon.svg, apple-icon.tsx, manifest.ts, robots.ts, sitemap.ts
  components/             one file per section, plus small client pieces
  content/
    profile.ts            all written content
    github-snapshot.json  offline fallback for GitHub data
  lib/
    github.ts             GitHub API, caching and fallbacks
    og.tsx                share image renderer
```
