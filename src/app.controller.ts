import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('App controller - Application health check')
@Controller('api')
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  @ApiOkResponse({ example: { health: 'ok' }, description: 'Health check response' })
  getHealthCheckStatus(): { health: string } {
    return this.appService.getHello();
  }
}
