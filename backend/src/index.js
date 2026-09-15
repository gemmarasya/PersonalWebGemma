import cors from 'cors';
import express from 'express';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.get('/api/health', (_request, response) => response.json({ status: 'ok' }));
app.get('/api/projects', (_request, response) => response.json({ projects: [] }));
app.post('/api/contact', (request, response) => response.status(202).json({ received: true, message: request.body }));
app.listen(port, () => console.log(`Portfolio API listening on http://localhost:${port}`));