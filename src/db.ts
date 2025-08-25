

import 'reflect-metadata';
import dotenv from 'dotenv';
dotenv.config();
import { DataSource } from 'typeorm';
import { Analysis } from './entity/Analysis';

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/resumeanalyzer',
  synchronize: true, // auto-create tables
  logging: false,
  entities: [Analysis],
});

export async function saveAnalysis(analysis: any) {
  const repo = AppDataSource.getRepository(Analysis);
  const entity = repo.create({ data: analysis });
  await repo.save(entity);
}
