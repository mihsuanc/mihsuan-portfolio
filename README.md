# Creative Designer Portfolio MVP

An English personal portfolio website built with Next.js, Tailwind CSS, and Framer Motion.

## Pages

- Home: positioning, featured works, and CTA
- About: design experience, tools, and background
- Works: project grid with category filtering
- Work Detail: reusable project template
- Contact: styled front-end inquiry form

## Content Management

Project content is centralized in `data/projects.ts`.

To update the portfolio later, edit:

- `title`
- `category`
- `coverImage`
- `images`
- `excerpt`
- `overview`
- `role`
- `deliverables`
- `challenge`
- `solution`

Local placeholder images are stored in `public/projects/`.

## Run Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.
