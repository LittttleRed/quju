import { IsOptional, IsString } from 'class-validator';

export class AdminTemplateQueryDto {
  @IsOptional()
  @IsString()
  scope?: string;

  @IsOptional()
  @IsString()
  status?: string;
}
