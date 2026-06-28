import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Client } from '@aws-sdk/client-s3';

@Injectable()
export class StorageService {
  private readonly client: S3Client;

  constructor(private readonly configService: ConfigService) {
    this.client = new S3Client({
      region: 'auto',
      endpoint: `${this.configService.getOrThrow<boolean>('MINIO_USE_SSL') ? 'https' : 'http'}://${this.configService.getOrThrow<string>('MINIO_ENDPOINT')}:${this.configService.getOrThrow<number>('MINIO_PORT')}`,
      forcePathStyle: true,
      credentials: {
        accessKeyId: this.configService.getOrThrow<string>('MINIO_ACCESS_KEY'),
        secretAccessKey: this.configService.getOrThrow<string>('MINIO_SECRET_KEY'),
      },
    });
  }

  getClient(): S3Client {
    return this.client;
  }

  getBucketName(): string {
    return this.configService.getOrThrow<string>('MINIO_BUCKET');
  }
}
