import express from 'express';
import { createServer, context, getServerPort } from '@devvit/web/server';
import { createPost } from './core/post';
import { simulateSentimentTick } from './core/sentiment';
import { updatePetFromSentiment, loadPetState } from './core/state';
import { loadHighlight } from './core/highlight';
import { completeDailyQuest, loadDailyQuest } from './core/quest';
import { loadLeaderboard, syncLeaderboardWithPet } from './core/leaderboard';
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text());
const router = express.Router();
router.get('/api/pet', async (_req, res) => {
    try {
        const sentiment = await simulateSentimentTick();
        const pet = await updatePetFromSentiment(sentiment);
        await syncLeaderboardWithPet(pet);
        const highlight = await loadHighlight();
        const alerts = [];
        if (pet.health <= 35) {
            alerts.push('Pet health is getting low—organize a kindness rally!');
        }
        if (sentiment.toxicity >= 0.3) {
            alerts.push('Heated thread alert! Rally calming replies to protect the pet.');
        }
        const payload = {
            type: 'pet',
            pet,
            sentiment,
            highlight,
            alerts,
        };
        res.json(payload);
    }
    catch (error) {
        console.error('Failed to fetch pet state', error);
        res.status(500).json({ status: 'error', message: 'Failed to load pet state' });
    }
});
router.get('/api/quest', async (_req, res) => {
    try {
        const quest = await loadDailyQuest();
        const payload = {
            type: 'quest',
            quest,
        };
        res.json(payload);
    }
    catch (error) {
        console.error('Failed to load daily quest', error);
        res.status(500).json({ status: 'error', message: 'Failed to load daily quest' });
    }
});
router.post('/api/quest/complete', async (req, res) => {
    try {
        const payload = req.body;
        const result = await completeDailyQuest(payload);
        res.json(result);
    }
    catch (error) {
        console.error('Failed to complete quest', error);
        res.status(500).json({ status: 'error', message: 'Unable to complete quest' });
    }
});
router.get('/api/leaderboard', async (_req, res) => {
    try {
        const leaderboard = await loadLeaderboard();
        res.json(leaderboard);
    }
    catch (error) {
        console.error('Failed to load leaderboard', error);
        res.status(500).json({ status: 'error', message: 'Failed to load leaderboard' });
    }
});
router.get('/api/pet/static', async (_req, res) => {
    try {
        const pet = await loadPetState();
        res.json(pet);
    }
    catch (error) {
        console.error('Failed to load stored pet', error);
        res.status(500).json({ status: 'error', message: 'Failed to load stored pet state' });
    }
});
router.post('/internal/on-app-install', async (_req, res) => {
    try {
        const post = await createPost();
        res.json({
            status: 'success',
            message: `Post created in subreddit ${context.subredditName} with id ${post.id}`,
        });
    }
    catch (error) {
        console.error(`Error creating post: ${error}`);
        res.status(400).json({
            status: 'error',
            message: 'Failed to create post',
        });
    }
});
router.post('/internal/menu/post-create', async (_req, res) => {
    try {
        const post = await createPost();
        res.json({
            navigateTo: `https://reddit.com/r/${context.subredditName}/comments/${post.id}`,
        });
    }
    catch (error) {
        console.error(`Error creating post: ${error}`);
        res.status(400).json({
            status: 'error',
            message: 'Failed to create post',
        });
    }
});
app.use(router);
const port = getServerPort();
const server = createServer(app);
server.on('error', (err) => console.error(`server error; ${err.stack}`));
server.listen(port);
//# sourceMappingURL=index.js.map