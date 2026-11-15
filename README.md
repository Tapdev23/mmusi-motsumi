# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploy to Vercel

The production build already targets Vercel: `npm run build` writes Vercel's
Build Output (`.vercel/output`) with a Node 22 server function, so the page is
server-rendered there the same way it is in preview.

1. In Lovable, connect the project to GitHub (Git sync) and push the latest commit.
2. In Vercel, choose **Add New → Project** and import that repository, on the branch
   you want to serve.
3. Vercel detects the framework automatically. Confirm: build command
   `npm run build`, Node.js version 22, output directory left empty.
4. No environment variables are needed for this site — it has no database or
   server-side keys. Add any here later if you connect a backend.
5. Deploy, then open the Vercel URL and check the page, the contact links, and a
   refresh on `/`.

Lovable's Publish button still publishes to Lovable hosting; Vercel deploys on
every push to the branch you picked.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
