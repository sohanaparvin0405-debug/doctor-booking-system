import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { createBackendApp } from './backend/app.js';
import { connectDatabase } from './backend/config/db.js';
import { env } from './backend/config/env.js';
import { runDatabaseSeed } from './backend/seed/seedData.js';

async function startServer() {
  const { mode } = await connectDatabase();
  await runDatabaseSeed();

  const app = createBackendApp();

  if (env.nodeEnv !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api') || req.path.startsWith('/admin')) {
        next();
        return;
      }
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(3000, 'localhost', () => {
  console.log(
    `Wellspring Medical server running on http://localhost:${3000} (db: ${mode})`
  );
});
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
