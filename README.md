# CyberKamui — Personal Developer & Cybersecurity Portfolio

A modern, minimalist, dark-first developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Nodemailer (SMTP)**.

## Architecture & Highlights

- **Modular Data-Driven Design:** Projects (`src/data/projects.ts`), skills (`src/data/skills.ts`), learning milestones (`src/data/journey.ts`), and social profiles (`src/config/site.ts`) are decoupled from UI components.
- **Real SMTP Contact Pipeline:** Serverless API endpoint (`src/app/api/contact/route.ts`) with input sanitization, honeypot spam filtering, rate limiting, and real SMTP delivery to `lorddalynx@gmail.com`.
- **Accessible & Performant Motion:** Built with Framer Motion and `useReducedMotion` support to respect user accessibility preferences.
- **Technical SEO Ready:** Includes dynamic `sitemap.xml`, `robots.txt`, semantic landmarks, and Open Graph metadata.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Email Transport:** Nodemailer (SMTP)
- **Hosting:** Vercel

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and supply your SMTP credentials:
   ```bash
   cp .env.example .env.local
   ```

   | Variable | Description | Example |
   | :--- | :--- | :--- |
   | `NEXT_PUBLIC_SITE_URL` | Canonical production URL | `https://cyberkamui.vercel.app` |
   | `SMTP_HOST` | Outgoing SMTP mail server | `smtp.gmail.com` |
   | `SMTP_PORT` | SMTP port (`465` for SSL, `587` for TLS) | `465` |
   | `SMTP_SECURE` | `true` for port 465, `false` for 587 | `true` |
   | `SMTP_USER` | Authenticated SMTP email address | `lorddalynx@gmail.com` |
   | `SMTP_PASS` | SMTP password or Gmail App Password | `xxxx xxxx xxxx xxxx` |
   | `CONTACT_RECEIVER_EMAIL` | Destination inbox for contact inquiries | `lorddalynx@gmail.com` |

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

## Verification & Production Build

Run typechecking, linting, and a production build before deploying:

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploying to Vercel

1. Push the updated repository to GitHub (`cyberkamui06/cyberkamui-portfolio`).
2. Import the repository into [Vercel](https://vercel.com/new).
3. Add all environment variables from `.env.example` under **Project Settings -> Environment Variables**.
4. Click **Deploy**. Vercel will automatically detect Next.js and build the production bundle.
