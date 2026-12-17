import {
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Patch,
  Body,
  UsePipes,
  UseGuards,
} from '@nestjs/common';
import { AppService } from './app.service.js';
import { CasePipe } from './common/pipes/case.pipe.js';
import { AuthGuard } from './common/guard/auth.guard.js';
import { UserAgent } from './common/decorators/user-agent.decorator.js';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('AppRoot')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('application')
  getHello(): string {
    return this.appService.getHello();
  }

  @UsePipes(CasePipe)
  @Post('application')
  postHello(@Body('data') data: string): string {
    return this.appService.postHello(data);
  }

  @UseGuards(AuthGuard)
  @Get('@me')
  profile() {
    return {
      id: 1,
      name: '111',
    };
  }

  @Get('agent')
  agent(@UserAgent() userAgent: string) {
    return {
      agent: userAgent,
    };
  }

  @Put('application')
  putHello(): string {
    return this.appService.putHello();
  }

  @Patch('application')
  patchHello(): string {
    return this.appService.patchHello();
  }

  @Delete('application')
  deleteHello(): string {
    return this.appService.deleteHello();
  }
}
