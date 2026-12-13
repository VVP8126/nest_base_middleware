import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'GET method';
  }

  postHello(data: string): string {
    return `Passed value in lowercase: ${data}`;
  }

  putHello(): string {
    return 'PUT method';
  }

  patchHello(): string {
    return 'PATCH method';
  }

  deleteHello(): string {
    return 'DELETE method';
  }
}
