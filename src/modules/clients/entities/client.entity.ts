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

  @Column({ unique: true, name: 'used_id' })
  userId: number;

  @Column({ type: 'varchar', length: 120, name: 'user_name' })
  userName: string;

  @Column({ type: 'varchar', length: 120, name: 'first_name' })
  firstName: string;

  @Column({ type: 'varchar', length: 120, nullable: true, name: 'last_name' })
  lastName: string | null;

  @Index()
  @Column({ name: 'phone_number', type: 'varchar', length: 13, unique: true })
  phoneNumber: string;

  @Column({
    type: 'varchar',
    length: 2048,
    nullable: true,
    name: 'photo_left_hand_url',
  })
  photoLeftHandUrl: string | null;

  @Column({
    type: 'varchar',
    length: 2048,
    nullable: true,
    name: 'photo_right_hand_url',
  })
  photoRightHandUrl: string | null;

  @Column({ type: 'date', nullable: true, name: 'date_of_birthday' })
  dateOfBirthday: string | null;

  @CreateDateColumn({
    name: 'created_at',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
  })
  updatedAt: Date;
}
