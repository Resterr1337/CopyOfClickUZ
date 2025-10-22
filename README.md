# Next.js TypeScript App

A modern Next.js 14 application with TypeScript, featuring the App Router, server components, and a clean, organized project structure.

## Features

- ✅ **Next.js 14** with App Router
- ✅ **TypeScript** for type safety
- ✅ **CSS Modules** for scoped component styling
- ✅ **ESLint** configuration for code quality
- ✅ **Responsive layout** with header and footer
- ✅ **Example pages** demonstrating routing

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

The page auto-updates as you edit files. Start by modifying `app/page.tsx`.

### Build for Production

Create an optimized production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Project Structure

```
.
├── app/              # App Router (Next.js 13+)
│   ├── layout.tsx    # Root layout component
│   ├── page.tsx      # Home page
│   ├── globals.css   # Global styles
│   └── about/        # About page route
├── components/       # Reusable React components
│   ├── Header.tsx
│   └── Footer.tsx
├── styles/           # CSS Modules
│   ├── Home.module.css
│   ├── Header.module.css
│   └── ...
├── public/           # Static assets (images, fonts, etc.)
└── next.config.js    # Next.js configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Learn More

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [Next.js App Router](https://nextjs.org/docs/app) - Understand the App Router architecture
- [TypeScript Documentation](https://www.typescriptlang.org/docs/) - TypeScript language reference
- [Learn Next.js](https://nextjs.org/learn) - Interactive Next.js tutorial

## Deployment

The easiest way to deploy your Next.js app is using the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
