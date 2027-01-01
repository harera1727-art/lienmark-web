Lienmark is a shared registry on Stellar that helps lenders stop the same car, generator or machine being pledged for two loans. Lenders and borrowers sign each claim together, assets can be held while a loan is processed, and refinancing moves a claim to a new lender in one step. Lienmark holds no funds and is not a legal filing.

# lienmark-web

React app for lenders and borrowers using Lienmark.

> Status: design stage. Testnet only.

## Three core features
- **Two-key liens:** the lender starts a lien; the borrower reviews it from a link and signs with their wallet.
- **Disbursement hold:** reserve an asset while processing a loan, with a visible countdown.
- **Atomic refinance:** a three-step tracker showing which party has signed.

## Screens
- **Check an asset:** clear, held, encumbered or disputed.
- **Signing inbox:** requests waiting for you.
- **My records:** extend, release, cancel holds and see upcoming expiries.
- **Admin:** approve lenders and flag disputes.

Loan documents are hashed in the browser and never uploaded. "Clear" means only that nothing active is recorded in Lienmark.

## Stack
Next.js 16, React 19, TypeScript, Tailwind CSS 4, Base UI. The design-stage app lives in `lienmark-ui-design/`.

## Run
```bash
cd lienmark-ui-design
pnpm install
pnpm dev
```
Copy `.env.example` to `.env` and fill in the values if you need a custom API URL or network settings.

## License
MIT
