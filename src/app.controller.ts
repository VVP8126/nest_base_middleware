import { Controller, Delete, Get, Post, Put } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('application')
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('application')
  postHello(): string {
    return this.appService.postHello();
  }

  @Put('application')
  putHello(): string {
    return this.appService.putHello();
  }

  @Delete('application')
  deleteHello(): string {
    return this.appService.deleteHello();
  }
}
