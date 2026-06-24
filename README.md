# Piixen Studio

Piixen Studio is a premium browser-based utility suite for students, developers, designers, and freelancers. The app runs entirely on the client side, keeping user inputs in the browser while offering a polished collection of productivity, academic, document, and creative tools.

Live site: [www.studio.piixen.com](https://www.studio.piixen.com)

## Highlights

- 25 client-side tools in a single fast web app
- No backend required for the core tool experience
- Professional monochrome interface with responsive navigation
- Local browser storage for favorites, recent tools, notes, and session state
- PDF, QR, Markdown, calculator, study, and productivity utilities

## Project Structure

```text
.
├── index.html
├── src/
│   ├── app.js
│   └── styles.css
├── assets/
├── archive/
│   └── Piixen Studio.original.html
├── netlify.toml
├── package.json
├── LICENSE
├── SECURITY.md
└── CONTRIBUTING.md
```

## Local Development

Install dependencies:

```bash
npm install
```

Run a local preview server:

```bash
npm start
```

Check JavaScript syntax:

```bash
npm run check
```

The app can also be opened directly from `index.html`, but a local server is recommended for a production-like preview.

## Deployment

This repository is configured for static hosting. On Netlify, use:

- Build command: none
- Publish directory: `.`

The included `netlify.toml` adds basic security headers and SPA-style fallback routing.

## Privacy Model

Piixen Studio is designed as a client-side app. Tool inputs are processed in the browser, and no application backend is required for the core workflow. Some external CDN assets are loaded for UI and tool libraries.

## Credits

Built and maintained by Ishraq Ahmed for Piixen BD.
