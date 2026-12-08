import { type NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

export class LogMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log(
      `Request from ${JSON.stringify(req.ip)}, method: ${req.method}, url: ${req.url}, baseUrl: ${req.baseUrl}`,
    );
    next();
  }
}
