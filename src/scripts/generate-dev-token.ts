import { config as loadEnv } from 'dotenv';
import { JwtService } from '@nestjs/jwt';

const DEFAULT_USER_ID = '0b4f0f8f-6f7f-4b9a-a4fb-8f72dfb94c01';

function getArgValue(flag: string): string | undefined {
  const index = process.argv.indexOf(flag);

  if (index === -1) {
    return undefined;
  }

  return process.argv[index + 1];
}

async function main(): Promise<void> {
  loadEnv();

  const userId = getArgValue('--userId') ?? process.argv[2] ?? DEFAULT_USER_ID;
  const secret = process.env.JWT_ACCESS_SECRET;
  const expiresIn = process.env.JWT_ACCESS_EXPIRES_IN ?? '7d';

  if (!secret) {
    throw new Error('JWT_ACCESS_SECRET is required');
  }

  const jwtService = new JwtService({
    secret,
    signOptions: {
      expiresIn: expiresIn as never,
    },
  });

  const accessToken = await jwtService.signAsync({
    sub: userId,
    scope: 'user',
  });

  process.stdout.write(
    `${JSON.stringify(
      {
        userId,
        tokenType: 'Bearer',
        expiresIn,
        accessToken,
      },
      null,
      2,
    )}\n`,
  );
}

void main();
