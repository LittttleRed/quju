import 'reflect-metadata';

import { config as loadEnv } from 'dotenv';
import { DataSource } from 'typeorm';

import { buildTypeOrmOptions } from './typeorm.config';

loadEnv();

export default new DataSource(buildTypeOrmOptions(process.env));
