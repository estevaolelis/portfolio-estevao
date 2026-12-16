# portfolio-estevao

My personal portfolio: who I am, my experience, my skills and my projects.

**Site:** [portfolio-estevao.vercel.app](https://portfolio-estevao.vercel.app)

## Stack

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS, deployed on Vercel.

## Projects list

The projects are chosen by hand in [`featuredProjects.ts`](src/services/featuredProjects.ts), which sets their order and descriptions. Their links, languages and dates come from the GitHub API, cached for an hour. If GitHub is unavailable, the page shows an error message with a retry button.

## Running it

```bash
npm ci
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Setting `GITHUB_TOKEN` in `.env.local` is optional. It raises the GitHub API rate limit.

| Command          | Description      |
| ---------------- | ---------------- |
| `npm run build`  | Production build |
| `npm run lint`   | ESLint           |
| `npm run format` | Formats the code |

## Author

Estêvão Lélis · [GitHub](https://github.com/estevaolelis) · [LinkedIn](https://www.linkedin.com/in/estevaolelis)
