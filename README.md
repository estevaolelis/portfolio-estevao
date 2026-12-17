# portfolio-estevao

My personal portfolio: who I am, my experience, my skills and my projects.

**Site:** [portfolio-estevao.vercel.app](https://portfolio-estevao.vercel.app)

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS and Framer Motion, deployed on Vercel.

## Projects list

The site shows the repositories pinned on my GitHub profile, in the same order, cached for an hour. [`featuredProjects.ts`](src/services/featuredProjects.ts) can replace a repository's description, and holds the list shown when GitHub is unavailable or no token is set.

## Running it

```bash
npm ci
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Set `GITHUB_TOKEN` in `.env.local` (and on Vercel) to load the pinned repositories. A token with read-only access to public repositories is enough.

| Command          | Description      |
| ---------------- | ---------------- |
| `npm run build`  | Production build |
| `npm run lint`   | ESLint           |
| `npm run format` | Formats the code |

## Author

Estêvão Lélis · [GitHub](https://github.com/estevaolelis) · [LinkedIn](https://www.linkedin.com/in/estevaolelis)
