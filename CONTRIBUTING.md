# Contributing to HUI

Thanks for your interest in contributing to HUI.

HUI is created and maintained by **Hardik Kanajariya**.

- GitHub: https://github.com/hardik-kanajariya
- GitHub: https://github.com/hardikkanajariya-in
- Website: http://hardikkanajariya.in

## Before You Start

- Read the project `README.md`
- Check existing issues and pull requests before starting work
- Keep changes focused and small when possible
- Follow the existing code style and architecture
- Make sure accessibility, responsiveness, and touch-friendliness remain intact

## Development Setup

1. Install dependencies with `pnpm install`
2. Start the app with `pnpm dev`
3. Run a production verification with `pnpm build`
4. Run lint checks with `pnpm lint`

## Branch Naming

Use descriptive branch names such as:

- `feat/button-variants`
- `fix/mobile-nav-focus-trap`
- `docs/readme-improvements`
- `chore/github-workflows`

## Commit Guidelines

Use clear, conventional commit messages when possible:

- `feat: add variant switcher`
- `fix: improve mobile drawer accessibility`
- `docs: update installation guide`
- `chore: add github workflow`

## Pull Request Checklist

Before opening a PR, please make sure:

- [ ] The change is scoped and intentional
- [ ] The app builds successfully with `pnpm build`
- [ ] Lint passes with `pnpm lint`
- [ ] UI changes were checked on mobile and desktop
- [ ] Accessibility concerns were considered
- [ ] Documentation was updated if needed

## Coding Expectations

- Prefer readable, maintainable code over clever code
- Keep components focused and reusable
- Respect the existing design tokens and CSS variable system
- Preserve keyboard accessibility and reduced-motion support
- Avoid unrelated refactors in the same pull request

## Reporting Bugs

Please use the GitHub issue templates and include:

- What happened
- Expected behavior
- Steps to reproduce
- Screenshots or recordings if helpful
- Environment details

## Feature Requests

Feature requests are welcome. Please describe:

- The problem you want to solve
- The proposed solution
- Any alternatives considered
- Example use cases

## Contributor Recognition

All meaningful contributions are appreciated and may be credited in project history, release notes, or contributor lists.

Thanks for helping improve HUI.
