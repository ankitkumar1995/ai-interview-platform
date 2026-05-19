import dotenv from 'dotenv';
dotenv.config();

import app from './app';
import { connectRedis } from './redis/redis';
const PORT = process.env.PORT || 4000;

async function startServer() {
  await connectRedis();

  app.listen(PORT, () => {
    console.log(`Node API running on port ${PORT}`);
  });
}

startServer();
