This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

## Cara Replikasi
```bash
$ cp .env.example .env
$
$ # sesuai data di .env seperti NEXT_PUBLIC_API_BASE_URL
$ # jalankan production
$ npm run build
$ #hasil file static bisa di serve misal dengan
$ npx serve@latest out
$
$ # jalankan development
$ npm run dev
```