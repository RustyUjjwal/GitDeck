import { Router } from 'express';
import { fetchSyncedGitHubProfile } from './syncProfile.ts';

export const githubSyncRouter = Router();

githubSyncRouter.get('/:username', async (req, res) => {
  const result = await fetchSyncedGitHubProfile(
    req.params.username || '',
    process.env.GITHUB_TOKEN
  );
  res.status(result.status).json(result.body);
});
