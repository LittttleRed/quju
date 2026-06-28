import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(private readonly configService: ConfigService) {}

  getHealth() {
    return {
      app: this.configService.getOrThrow<string>('APP_NAME'),
      env: this.configService.getOrThrow<string>('NODE_ENV'),
      status: 'ok',
    };
  }
}
