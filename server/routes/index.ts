// routes/index.ts
// Defines the API endpoints for the backend.
// Right now there is just one: GET /api/hello
// which returns a JSON object with a greeting.
// As your app grows, add more routes here or
// split them into separate files (e.g. users.ts, products.ts).

import { Router, type Request, type Response } from 'express';

const router = Router();

router.get('/api/hello', (req: Request, res: Response) => {
  res.json({ message: 'Hello World!' });
});

export default router;