import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class Analysis {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'jsonb' })
  data!: any;

  @CreateDateColumn()
  created_at!: Date;
}
