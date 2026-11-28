import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'node:path';
import fs from 'node:fs';
import { attachUser, authRouter } from './routes/auth.js';
import { apiRouter } from './routes/api.js';

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(
  cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());
app.use(attachUser);

app.use('/api/auth', authRouter);
app.use('/api', apiRouter);

// Serve production frontend build from main project/dist
const projectDist = path.resolve(process.cwd(), '../project/dist');
if (fs.existsSync(projectDist)) {
  app.use(express.static(projectDist));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(projectDist, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`NERIS Personality Intelligence Server running on http://localhost:${PORT}`);
});
