# Swalpesh Kotalwar: portfolio website

My personal website, built with React and Material UI. It covers my experience, projects, skills and education, with interactive diagrams of the systems I worked on.

## Built with

- React and React Router
- Material UI, with light and dark themes
- Motion for animations (they switch off when the visitor's device asks for reduced motion)
- Vite
- GitHub Actions and GitHub Pages for deployment

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173.

To check the production version:

```bash
npm run build
npm run preview
```

## Where to change things

| To change | Edit |
| --- | --- |
| Email, phone, links, location | `src/data/profile.js` |
| Jobs, production fixes, home page diagram | `src/data/experience.js` |
| Projects and the observability diagram | `src/data/projects.js` |
| Skills and where each was used | `src/data/skills.js` |
| Degrees, certification, timeline | `src/data/education.js` |
| Colors and fonts | `src/theme.js` |
| Resume download | replace `public/Swalpesh_Kotalwar_Resume.pdf` |

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages, using `.github/workflows/deploy.yml`. In the repository, **Settings > Pages > Source** must be set to **GitHub Actions**.
