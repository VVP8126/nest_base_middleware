import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'GET method';
  }

  postHello(): string {
    return 'POST method';
  }

  putHello(): string {
    return 'PUT method';
  }

  deleteHello(): string {
    return 'DELETE method';
  }
}
