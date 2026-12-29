# GivenX

The GivenX website: solutions, services, industries, approach, funding, about and a contact form, in English, French and Arabic.
Built with [Next.js](https://nextjs.org) and Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
npm run start
```

## Where things are

- `src/content/en.ts`, `fr.ts`, `ar.ts`: every word of the site. The three files have the same shape, and the build fails if a line is missing in one of them.
- `src/content/site.ts`: what is the same in every language, such as addresses, links between pages, tools and company details.
- `src/app/[lang]`: the pages. `src/proxy.ts` gives each address its language and answers unknown addresses with a 404.
- `src/components/drawings`: the cards, drawn in code. They mirror themselves in Arabic.
- `src/styles`: one stylesheet for each part of the site. The colors, fonts and spacing are in `src/app/globals.css`.
- `public/industries`: the scene of each industry, cut for a computer, a tablet, a phone and its card.

## Before going live

- Fill in `company` in `src/content/site.ts`. The legal notice shows only the lines that are filled in, and the privacy page shows the retention period once there is one.
- Check the funding programs in the three language files. Their rates and dates were checked on December 28, 2026.

## The contact form

Without any setup, the form opens the visitor's email app with the request filled in.

To receive requests directly, set `CONTACT_WEBHOOK_URL` to an address that accepts JSON, for example a webhook in n8n or Make, then build the site again.
Each request then arrives as `language`, `about`, `situations`, `more`, `company`, `sector`, `name`, `email`, `phone` and `consent`. The site stores nothing itself.
