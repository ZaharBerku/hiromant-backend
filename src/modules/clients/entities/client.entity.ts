import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { IClient } from '../types/clients.types';

@Entity({ name: 'clients' })
export class ClientEntity implements IClient {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  userId: number;

  @Column({ type: 'varchar', length: 120 })
  userName: string;

  @Column({ type: 'varchar', length: 120 })
  firstName: string;

  @Column({ type: 'varchar', length: 120, nullable: true })
  lastName: string | null;

  @Index({ unique: true })
  @Column()
  phoneNumber: string;

  @Column({ type: 'varchar', length: 2048, nullable: true })
  photoLeftHandUrl: string | null;

  @Column({ type: 'varchar', length: 2048, nullable: true })
  photoRightHandUrl: string | null;

  @Column({ type: 'date', nullable: true })
  dateOfBirthday: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
