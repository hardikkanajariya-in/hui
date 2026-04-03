<div align="center">

# HUI

**A modern, open-source React UI component library and interactive showcase platform.**

Built with Next.js 16, React 19, Tailwind CSS 4, Framer Motion 12, and TypeScript 5.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![CI](https://github.com/hardikkanajariya-in/hui/actions/workflows/ci.yml/badge.svg)](https://github.com/hardikkanajariya-in/hui/actions/workflows/ci.yml)
[![CodeQL](https://github.com/hardikkanajariya-in/hui/actions/workflows/codeql.yml/badge.svg)](https://github.com/hardikkanajariya-in/hui/actions/workflows/codeql.yml)
[![GitHub Stars](https://img.shields.io/github/stars/hardikkanajariya-in/hui?style=flat&logo=github)](https://github.com/hardikkanajariya-in/hui/stargazers)
[![GitHub Issues](https://img.shields.io/github/issues/hardikkanajariya-in/hui)](https://github.com/hardikkanajariya-in/hui/issues)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![pnpm](https://img.shields.io/badge/pnpm-10-f69220?logo=pnpm)](https://pnpm.io)

[Live Demo](http://hardikkanajariya.in) · [Repository](https://github.com/hardikkanajariya-in/hui) · [Report Bug](https://github.com/hardikkanajariya-in/hui/issues/new?template=bug_report.yml) · [Request Feature](https://github.com/hardikkanajariya-in/hui/issues/new?template=feature_request.yml)

</div>

---

## Features

- **Component Registry** — Browse components, sections, pages, and templates in an interactive catalog
- **Live Playground** — Edit props in real-time with auto-generated controls and instant preview
- **Code Preview** — Server-side Shiki syntax highlighting with one-click copy
- **Variant System** — Compare multiple component variants side by side
- **Responsive Preview** — Test layouts at mobile, tablet, and desktop breakpoints
- **Search & Filter** — Find components by name or filter by tags
- **Documentation Panel** — Usage examples, installation commands, and API reference
- **Dark/Light Mode** — System-aware theme with smooth transitions
- **Scroll Animations** — Reveal effects with `prefers-reduced-motion` support
- **Accessible** — Skip links, focus traps, ARIA attributes, keyboard navigation

## Project Status

HUI is currently in active development.

- The **platform/docs site** is already functional and open source
- The **`packages/hui` npm package** is scaffolded and ready for component exports
- More production-ready public component exports will be added incrementally

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| UI | [React 19](https://react.dev) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) |
| Animation | [Framer Motion 12](https://motion.dev) |
| Syntax Highlighting | [Shiki 4](https://shiki.style) |
| Language | [TypeScript 5](https://typescriptlang.org) |
| Package Manager | [pnpm 10](https://pnpm.io) |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) 18.17 or later
- [pnpm](https://pnpm.io) 10+

### Installation

```bash
# Clone the repository
git clone https://github.com/hardikkanajariya-in/hui.git
cd hui

# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the platform.

### Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server with Turbopack |
| `pnpm build` | Create optimized production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint checks |

## Project Structure

```
hui/
├── app/                    # Next.js App Router pages
│   ├── (platform)/         # Platform shell (navbar, sidebar, footer)
│   │   ├── components/     # Component browse & detail pages
│   │   ├── sections/       # Section browse & detail pages
│   │   ├── pages/          # Page browse & detail pages
│   │   └── templates/      # Template browse & detail pages
│   └── globals.css         # Global styles & design tokens
├── components/
│   ├── platform/           # Platform-specific components
│   │   ├── browse-grid.tsx
│   │   ├── code-panel.tsx
│   │   ├── docs-panel.tsx
│   │   ├── floating-shapes.tsx
│   │   ├── glass-card.tsx
│   │   ├── playground.tsx
│   │   ├── reveal.tsx
│   │   ├── variant-switcher.tsx
│   │   ├── viewport-preview.tsx
│   │   └── ...
│   └── ui/                 # Reusable UI primitives
│       ├── accordion.tsx
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── divider.tsx
│       ├── dropdown.tsx
│       ├── input.tsx
│       ├── skeleton.tsx
│       ├── spinner.tsx
│       ├── switch.tsx
│       └── tabs.tsx
├── lib/
│   ├── registry/           # Component registry & types
│   ├── hooks/              # Custom React hooks
│   ├── shiki.ts            # Syntax highlighter config
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
```

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) before submitting a pull request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please make sure to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

## Author

Created and maintained by **[Hardik Kanajariya](http://hardikkanajariya.in)**.

- GitHub: [@hardik-kanajariya](https://github.com/hardik-kanajariya)
- GitHub: [@hardikkanajariya-in](https://github.com/hardikkanajariya-in)
- Website: [hardikkanajariya.in](http://hardikkanajariya.in)

## Acknowledgments

- [Next.js](https://nextjs.org) for the React framework
- [Tailwind CSS](https://tailwindcss.com) for utility-first styling
- [Framer Motion](https://motion.dev) for animations
- [Shiki](https://shiki.style) for syntax highlighting
- [Vercel](https://vercel.com) for hosting and deployment

---

<div align="center">

**[⬆ Back to Top](#hui)**

Made with ❤️ by [Hardik Kanajariya](http://hardikkanajariya.in)

</div>
