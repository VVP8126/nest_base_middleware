import type { Request, Response, NextFunction } from 'express';

export function functionalLogger(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (req.method === 'GET') {
    console.log('Functional LOGGER works for GET method');
  }
  next();
}
