import { IsOptional, IsString } from 'class-validator';

export class SocialTemplateQueryDto {
  @IsOptional()
  @IsString()
  scene?: string;

  @IsOptional()
  @IsString()
  status?: string;
}
