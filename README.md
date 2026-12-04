# konosuke.dev

My personal portfolio.

Built with React, TypeScript, Tailwind CSS, and shadcn/ui. Hosted on Cloudflare Workers.

[Visit konosuke.dev](https://konosuke.dev)

<p align="center">
  <img src="docs/images/screenshot.png" alt="Screenshot of konosuke.dev" width="360" />
</p>

## Development

Use Node.js 26 and the pnpm version specified in `package.json`.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

```bash
pnpm build    # Build for production
pnpm preview  # Preview the production build
```

Pushes to `main` are automatically deployed through GitHub Actions.
