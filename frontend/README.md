# Frontend Project

A Next.js TypeScript frontend application with Ant Design, connected to a REST API.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Generate API types from Swagger:
```bash
npm run generate:types
```

Note: Make sure your API server is running at `http://localhost:4020` before generating types.

## Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building

Build for production:
```bash
npm run build
```

This will create a static export in the `out` directory.

## Project Structure

```
frontend/
├── src/
│   ├── app/          # Next.js App Router pages
│   ├── components/   # React components
│   ├── lib/          # API client and utilities
│   └── types/        # TypeScript types (including generated)
├── public/           # Static assets
├── next.config.js
├── tsconfig.json
└── package.json
```

## API Configuration

The API client is configured to connect to `http://localhost:4020` by default. You can override this by setting the `NEXT_PUBLIC_API_URL` environment variable.

## Type Generation

Types are automatically generated from the Swagger specification at `http://localhost:4020/swagger`. Run `npm run generate:types` to regenerate types after API changes.

