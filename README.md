# kalidassrathinam.com

Personal portfolio site: profile, projects, experience and a contact form.

- `public/`: the static site (HTML, CSS, JavaScript; no build step). Content lives in `public/assets/site.js`.
- `src/`: a Cloudflare Worker that handles the contact form (`POST /api/contact`) and emails the message.
- `wrangler.jsonc`: Cloudflare Workers config (static assets, email binding, custom domain).

## Run locally

```sh
cd public && python3 -m http.server 4322
```

The contact form needs Cloudflare to send email, so locally it shows "not connected yet".

## Deploy

Cloudflare Workers Builds deploys `main` on every push (`npx wrangler deploy`).
The contact form needs two Worker variables set in the Cloudflare dashboard: `CONTACT_FROM` and `CONTACT_TO` (secret).
