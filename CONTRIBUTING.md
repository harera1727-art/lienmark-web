# Contributing to Lienmark

Thank you for your interest in Lienmark. This guide explains how to set up the project and send a change.

## Set up

The app is in `lienmark-ui-design/`. It uses pnpm.

```bash
cd lienmark-ui-design
pnpm install
pnpm dev
```

Before you open a pull request, run these checks:

```bash
pnpm exec tsc --noEmit
pnpm build
```

## Make a change

1. Create a branch from `main` with a short name, for example `fix/lookup-empty-state`.
2. Keep each pull request focused on one change.
3. Write a short title and complete the pull request template.
4. Link the issue that the change fixes, if one exists.

## Code style

- Use TypeScript with strict mode. Do not use `any` unless there is a clear reason.
- Keep components small. Move reusable data and helpers out of `lienmark-dashboard.tsx` when they grow.
- Use the existing CSS classes and color variables in `app/globals.css`.
- Make interactive controls keyboard accessible. Add a label when an icon button has no text.

## Reporting bugs

Open an issue with the bug report template. Include the steps to reproduce the problem and what you expected to see.

## License

By contributing, you agree that your work is licensed under the MIT License.
