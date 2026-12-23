import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH is set by the GitHub Actions workflow:
//   ""            for a repo named <username>.github.io
//   "/repo-name"  for any other repo name
const base = `${process.env.BASE_PATH ?? ''}/`;

export default defineConfig({ base, plugins: [react()] });
