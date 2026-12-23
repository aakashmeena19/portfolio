# Akash Meena — Portfolio

A responsive portfolio built with Next.js, React, Tailwind CSS, and Three.js. It includes interactive 3D sections, a persistent light/dark theme, resume download, contact form, and SEO metadata.

## Run locally

```bash
npm install
Copy-Item .env.example .env
npm run dev
```

On macOS or Linux, use `cp .env.example .env` for the copy step.

## Environment variables

Fill `.env` locally and set the same values in your hosting provider. Never commit `.env`.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Full public site URL. Canonical URL, Open Graph URL, `robots.txt`, and `sitemap.xml` derive from it. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public email shown in the portfolio and used for mail links. |
| `NEXT_PUBLIC_CONTACT_PHONE` | Public phone number shown in the hero and footer. |
| `NEXT_PUBLIC_GITHUB_URL` | GitHub profile link shown in the hero and footer. |
| `NEXT_PUBLIC_LINKEDIN_URL` | LinkedIn profile link shown in the hero and footer. |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | [Web3Forms](https://web3forms.com/) access key for contact form delivery. Verify the receiving email address in Web3Forms. This key is exposed in browser code by design. |

The sample profile formats are in `.env.example`; leave a value blank until you have the real one. `NEXT_PUBLIC_` values appear on the public site, so do not put secrets in them. Git ignores `.env` and other `.env*` files except `.env.example`. Restart the dev server after editing `.env`. Until the form key is configured, the form shows an email fallback if `NEXT_PUBLIC_CONTACT_EMAIL` is set. The resume download uses `public/Akash_Meena_Resume.pdf`.

## Contact form

Create a Web3Forms access key for the inbox that should receive messages, verify that inbox, and set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env` and your deployment environment. Restart or redeploy after changing it. `NEXT_PUBLIC_CONTACT_EMAIL` only controls the email displayed on the page; it does not choose the form's receiving inbox.

Visitors must enter their name, email, subject, and message. Their subject becomes the email subject. Send a test submission after deployment and check the receiving inbox and spam folder.

## Project structure

- `app/`: page, 404 routing, layout, global theme/font, and SEO routes.
- `components/`: portfolio sections, shared header/footer, and the 404 UI.
- `lib/`: environment-based public contact details.
- `public/`: public resume PDF.

The chatbot icon is intentionally disabled in `app/page.tsx` until its MCP and RAG integration is ready.

## Checks

```bash
npm run lint
npm run build
```

## License and credit

Code is licensed under the [MIT License](LICENSE), copyright © 2026 Akash Meena. You may use and modify it, but copies or substantial portions must retain the copyright and license notice. Portfolio content and personal resume details belong to Akash Meena; replace them with your own before publishing a derivative site.
