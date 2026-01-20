import express from 'express';
import cors from 'cors';
import { json } from 'body-parser';

import { requestLogger } from './middleware/requestLogger';
import { rateLimiter } from './middleware/rateLimiter';
import { errorHandler } from './middleware/errorHandler';
import { registerRoutes } from './routes';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(json());

  app.use(requestLogger);
  app.use(rateLimiter);


  registerRoutes(app);

  app.use(errorHandler);

  return app;
}
