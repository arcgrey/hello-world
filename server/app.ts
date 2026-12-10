// app.ts
// The Express backend entry point. It:
// 1. Creates an Express server
// 2. Registers the API routes from routes/index.ts
// 3. In production, serves the compiled frontend files
//    from the client/dist folder that Vite builds
// 4. Starts listening on port 3000

import express from 'express';
import path from 'path';
import routes from './routes/index';

const app = express();
const PORT = process.env.PORT || 3000;

// API routes
app.use(routes);

// Serve the compiled frontend in production
// (In development, Vite serves the frontend on its own port)
app.use(express.static(path.join(__dirname, '..', 'client', 'dist')));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});