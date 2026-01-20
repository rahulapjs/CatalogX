import { Request, Response, NextFunction } from 'express';
import { redis } from '../config/redis';

const WINDOW_SECONDS = 60;
const MAX_REQUESTS = 100;

export async function rateLimiter(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const key = `rate:${req.ip}`;

  const count = await redis.incr(key);

  if (count === 1) {
    await redis.expire(key, WINDOW_SECONDS);
  }

  if (count > MAX_REQUESTS) {
    return res.status(429).json({
      message: 'Too many requests',
    });
  }

  next();
}
